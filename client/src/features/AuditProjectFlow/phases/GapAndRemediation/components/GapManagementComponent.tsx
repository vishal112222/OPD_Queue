import { useEffect } from "react";
import { Search, ChevronDown, FileText } from "lucide-react";
import GapsTabs from "./GapsTabs";
import styles from "./styles/GapManagementComponent.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { AlertTriangle } from "lucide-react";
import {
  fetchGapsDevices,
  fetchGapsRemediation,
  fetchOneDevicesRef,
  fetchOnestakeholderGaps,
  setIsGapRemediation,
} from "../../../../../redux/GapsRemediationSlice";
import {useGapAndRemediationView} from "../useGapAndRemediationView";

interface Evidence {
  name: string;
  uploadedAt: string;
}
// Define the type for the flattened gap object
interface FlattenedGap {
  id: string;
  description: string;
  controlReference: string;
  AEInternalAssessor: string;
  Status: string;
  previousEvidence: Evidence[];
  previousDate: string;
  latestEvidence: Evidence[];
  latestDate: string;
  resolutionComment: string;
  resolutionDate: string;
  originalId: string;
  ReqNo: string;
  subReqNo: string;
  originalIndex?: number;
  isFirstInGroup?: boolean;
  rowSpan?: number;
  uploadedAt?: string;
}

const GapManagementComponent = () => {
  const {
    setSearchTerm,
    searchTerm,
    statusFilter,
    setStatusFilter,
    assessorFilter,
    setAssessorFilter,
    requirementFilter,
    selectedRow,
    selectedReqNo,
    ActiveFilter,
    selectedProject,
    handleResolveClick,
    handleRowClick,
    flattenedGaps,
    gapRemediationDropdown,
    setDropdownFilter,
    handleEvidenceClick,
    axiosInstance,
    dispatch,
    navigate,
  } = useGapAndRemediationView();

  useEffect(() => {
    if (
      Array.from({ length: 12 }, (_, i) => `Req-${i + 1}`).includes(
        selectedReqNo ?? ""
      )
    ) {
      dispatch(
        fetchGapsRemediation({
          projectId: selectedProject?._id ?? "",
          reqNo: selectedReqNo ?? "",
          axiosInstance,
        })
      );
    } else if (
      [
        "Firewall",
        "Router",
        "Switch",
        "Database",
        "Cloud Network",
        "Server Hardening",
      ].includes(selectedReqNo ?? "")
    ) {
      dispatch(
        fetchGapsDevices({
          projectId: selectedProject?._id ?? "",
          deviceType: selectedReqNo ?? "",
          axiosInstance,
        })
      );
    } else if (ActiveFilter?.value === "Stakeholder") {
      dispatch(
        fetchOnestakeholderGaps({
          projectId: selectedProject?._id ?? "",
          AEInternalAssessor: selectedReqNo ?? "",
          axiosInstance,
        })
      );
    } else {
      dispatch(
        fetchOneDevicesRef({
          projectId: selectedProject?._id ?? "",
          deviceRef: selectedReqNo ?? "",
          axiosInstance,
        })
      );
    }
  }, [dispatch, requirementFilter]);

  // Process gaps for merging cells
  const processGapsForMerging = (gaps: FlattenedGap[]): FlattenedGap[] => {
    const processed: FlattenedGap[] = [];
    const gapGroups: { [key: string]: FlattenedGap[] } = {};

    // Group gaps by ID and control reference
    gaps.forEach((gap, index: number) => {
      const groupKey = `${gap.id}-${gap.controlReference}`;
      if (!gapGroups[groupKey]) {
        gapGroups[groupKey] = [];
      }
      gapGroups[groupKey].push({ ...gap, originalIndex: index });
    });

    // Process each group
    Object.keys(gapGroups).forEach((groupKey: string) => {
      const group = gapGroups[groupKey];
      group.forEach((gap, indexInGroup: number) => {
        processed.push({
          ...gap,
          isFirstInGroup: indexInGroup === 0,
          rowSpan: group.length,
        });
      });
    });

    return processed;
  };

  const processedGaps = processGapsForMerging(flattenedGaps);

  // Get unique assessors from the data
  const uniqueAssessors = Array.from(
    new Set(flattenedGaps.map((gap) => gap.AEInternalAssessor).filter(Boolean))
  ).sort();

  const getStatusChip = (status: string) => {
    let colorClass = "";

    switch (status.toLowerCase()) {
      case "pending client":
        colorClass = styles.statusClient;
        break;
      case "pending qsa":
        colorClass = styles.statusQsa;
        break;
      case "yet to sent":
        colorClass = styles.statusYet;
        break;
      case "resolved":
        colorClass = styles.statusResolved;
        break;
      default:
        colorClass = styles.statusDefault;
    }

    return (
      <span className={`${styles.statusChip} ${colorClass}`}>{status}</span>
    );
  };

  return (
    <div className={styles.container}>
      <nav className={styles.breadcrumb}>
        <span
          className={styles.crumb}
          onClick={() => navigate("/landing/ProjectView")}
        >
          Gap overview
        </span>
        <span className={styles.separator}>/</span>
        <span className={`${styles.crumb} ${styles.active}`}>
          Identified gaps
        </span>
      </nav>
      <div className={styles.cardHeading}>
        <div className={styles.iconBoxHeading}>
          <AlertTriangle size={20} />
        </div>
        <div className={styles.contentHeading}>
          <div className={styles.titleHeading}>Identified Gaps</div>
          <div className={styles.descriptionHeading}>
            Review and manage identified gaps for remediation tracking.
          </div>
        </div>
      </div>
      <GapsTabs />
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <div className={styles.searchContainer}>
            <Search className={styles.searchIcon} />
            <input
              type="text"
              className={styles.searchInput}
              placeholder="Search gaps..."
              value={searchTerm}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSearchTerm(e.target.value)
              }
            />
          </div>
          <SelectDropdown
            title={gapRemediationDropdown.title}
            options={gapRemediationDropdown.options || []}
            value={requirementFilter}
            onChange={(e) => setDropdownFilter(e.target.value)}
          />
        </div>
        <div className={styles.controls}>
          <div className={styles.dropdown}>
            <select
              value={assessorFilter}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setAssessorFilter(e.target.value)
              }
              className={styles.statusSelect}
            >
              <option value="all assessors">All Assessors</option>
              {uniqueAssessors.map((assessor) => (
                <option key={assessor} value={assessor.toLowerCase()}>
                  {assessor}
                </option>
              ))}
            </select>
            <ChevronDown className={styles.dropdownIcon} />
          </div>
          <div className={styles.dropdown}>
            <select
              value={statusFilter}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                setStatusFilter(e.target.value)
              }
              className={styles.statusSelect}
            >
              <option value="all status">All Status</option>
              <option value="pending client">Pending Client</option>
              <option value="pending qsa">Pending QSA</option>
              <option value="yet to send">Yet to Send</option>
              <option value="resolved">Resolved</option>
            </select>
            <ChevronDown className={styles.dropdownIcon} />
          </div>
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <thead className={styles.tableHeader}>
            <tr>
              <th className={styles.gapDetailsHeader}>Gap Details</th>
              <th className={styles.evidenceHeader}>Evidence</th>
              <th className={styles.assessorHeader}>
                Internal
                <br />
                Assessor
              </th>
              <th className={styles.commentHeader}>Resolution Comment</th>
              <th className={styles.statusHeader}>Status</th>
              <th className={styles.actionHeader}>Action</th>
            </tr>
          </thead>
        </table>
        <div className={styles.scrollBody}>
          <table className={styles.table}>
            <tbody>
              {processedGaps.map((gap: FlattenedGap, index: number) => (
                <tr
                  key={gap.originalId || index}
                  className={`${styles.tableRow} ${
                    selectedRow === gap.originalIndex ? styles.selectedRow : ""
                  }`}
                  onClick={() => handleRowClick(gap.originalIndex || 0)}
                >
                  {/* Gap Details - merged cell */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.gapDetailsCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      <div className={styles.gapHeader}>
                        <div className={styles.gapId}>{gap.id}</div>
                      </div>
                      {gap.description && (
                        <div className={styles.gapDescription}>
                          {gap.description}
                        </div>
                      )}
                      <div className={styles.controlRef}>
                        {gap.controlReference}
                      </div>
                    </td>
                  )}

                  {/* Evidence - individual cells */}
                  <td className={`${styles.tableCell} ${styles.evidenceCell}`}>
                    <div className={styles.evidenceSection}>
                      <div className={styles.evidenceLabel}>
                        Previous Evidence
                      </div>
                      <div className={styles.evidenceContainer}>
                        {Array.isArray(gap.previousEvidence) &&
                        gap.previousEvidence.length > 0 ? (
                          <>
                            {gap.previousEvidence.map(
                              (evidence: Evidence, idx: number) => (
                                <>
                                  <div
                                    key={idx}
                                    className={styles.evidenceLink}
                                    onClick={(e: React.MouseEvent) => {
                                      e.stopPropagation();
                                      handleEvidenceClick(evidence.name);
                                    }}
                                  >
                                    <FileText className={styles.viewIcon} />
                                    <span className={styles.evidenceText}>
                                      {evidence.name}
                                    </span>
                                  </div>
                                  <div>
                                    Submitted:{" "}
                                    {new Date(
                                      evidence.uploadedAt
                                    ).toLocaleString("en-GB", {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                      hour12: true,
                                    })}
                                  </div>
                                </>
                              )
                            )}
                          </>
                        ) : (
                          <span className={styles.noEvidenceText}>
                            No previous evidence
                          </span>
                        )}
                      </div>
                    </div>

                    <div className={styles.evidenceSection}>
                      <div className={styles.evidenceLabel}>
                        Latest Evidence
                      </div>
                      <div className={styles.evidenceContainer}>
                        {Array.isArray(gap.latestEvidence) &&
                        gap.latestEvidence.length > 0 ? (
                          <>
                            {gap.latestEvidence.map(
                              (evidence: Evidence, idx: number) => (
                                <>
                                  <div
                                    key={idx}
                                    className={styles.evidenceLink}
                                    onClick={(e: React.MouseEvent) => {
                                      e.stopPropagation();
                                      handleEvidenceClick(evidence.name);
                                    }}
                                  >
                                    <FileText className={styles.viewIcon} />
                                    <span className={styles.evidenceText}>
                                      {evidence.name}
                                    </span>
                                  </div>
                                  <div>
                                    Submitted:{" "}
                                    {new Date(
                                      evidence.uploadedAt
                                    ).toLocaleString("en-GB", {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                      hour12: true,
                                    })}
                                  </div>
                                </>
                              )
                            )}
                          </>
                        ) : (
                          <div className={styles.noEvidenceText}>
                            No evidence submitted
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Internal Assessor - merged cell */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.assessorCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      <div className={styles.assessorContainer}>
                        <div className={styles.assessorAvatar}>
                          {gap.AEInternalAssessor?.charAt(0) || "A"}
                        </div>
                        <div className={styles.assessorName}>
                          {gap.AEInternalAssessor}
                        </div>
                      </div>
                    </td>
                  )}

                  {/* Resolution Comment - merged cell */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.commentCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      <div className={styles.resolutionContainer}>
                        {gap.resolutionComment && (
                          <div className={styles.resolutionText}>
                            {gap.resolutionComment}
                          </div>
                        )}
                        {gap.resolutionDate && (
                          <div className={styles.dateText}>
                            {gap.resolutionDate}
                          </div>
                        )}
                      </div>
                    </td>
                  )}

                  {/* Status - merged cell */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.statusCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      {getStatusChip(gap.Status)}
                    </td>
                  )}

                  {/* Action - merged cell */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.actionCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      <button
                        className={styles.resolveButton}
                        onClick={(e) => {
                          e.stopPropagation();
                          dispatch(setIsGapRemediation(true));
                          handleResolveClick(
                            gap.ReqNo,
                            gap.controlReference,
                            gap.subReqNo,
                            gap.AEInternalAssessor
                          );
                        }}
                      >
                        Resolve
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default GapManagementComponent;
