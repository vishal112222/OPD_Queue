import { useEffect } from "react";
import { Search, FileText, UserRound } from "lucide-react";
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
import {
  FlattenedGap,
  useGapAndRemediationView,
} from "../useGapAndRemediationView";
import CommentModal from "./CommentModal";
import { setSelectedPhase } from "../../../../../redux/phaseSlice";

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
    gapRemediationDropdown,
    setDropdownFilter,
    handleEvidenceClick,
    axiosInstance,
    dispatch,
    navigate,
    loadStatus,
    gapsStatus,
    setOpenCommentModal,
    setSelectedComment,
    openCommentModal,
    selectedComment,
    processedGaps,
    uniqueAssessors,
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

  useEffect(() => {
    loadStatus();
  }, [axiosInstance]);

  return (
    <div className={styles.container}>
      <nav className={styles.breadcrumb}>
        <span
          className={styles.crumb}
          onClick={() => {navigate("/landing/ProjectView")
            dispatch(setSelectedPhase("gapAndRemediation"));
           }}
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
          <AlertTriangle size={15} />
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
          <SelectDropdown
            title={gapRemediationDropdown.title}
            options={gapRemediationDropdown.options || []}
            value={requirementFilter}
            borderRadius="6px"
            onChange={(e) => setDropdownFilter(e.target.value)}
          />
          <SelectDropdown
            title={"Assessors"}
            options={["All", ...uniqueAssessors] }
            value={assessorFilter}
            borderRadius="6px"
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setAssessorFilter(e.target.value)
            }
          />
          <SelectDropdown
            title={"Status"}
            options={["All", ...gapsStatus]}
            value={statusFilter}
            borderRadius="6px"
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setStatusFilter(e.target.value)
            }
          />
        </div>
      </div>

      <div className={styles.tableContainer}>
        <table className={styles.table}>
          <colgroup>
            <col className={styles.gapDetailsCellwidth} />
            <col className={styles.evidenceCellwidth} />
            <col className={styles.InternalAssessorCellWidth} />
            <col className={styles.StatusCellwidth} />
            <col className={styles.ActionCellwidth} />
          </colgroup>

          <thead className={styles.tableHeader}>
            <th className={styles.gapDetailsHeader}>
              Gap Details
              <div className={styles.searchContainer}>
                <Search className={styles.searchIcon} />
                <input
                  type="text"
                  className={styles.searchInput}
                  placeholder="Search gaps..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </th>

            <th className={styles.evidenceHeader}>Evidence</th>
            <th className={styles.assessorHeader}>Internal Assessor</th>
            <th className={styles.commentHeader}>Resolution Comment</th>
            <th className={styles.statusHeader}>Status</th>
            <th className={styles.actionHeader}>Action</th>
          </thead>
        </table>

        <div className={styles.scrollBody}>
          <table className={styles.table}>
            <colgroup>
              <col className={styles.gapDetailsCellwidth} />
              <col className={styles.evidenceCellwidth} />
              <col className={styles.InternalAssessorCellWidth} />
              <col className={styles.StatusCellwidth} />
              <col className={styles.ActionCellwidth} />
            </colgroup>

            <tbody>
              {processedGaps.map((gap: FlattenedGap, index: number) => (
                <tr
                  key={gap.originalId || index}
                  className={`${styles.tableRow} ${
                    selectedRow === gap.originalIndex ? styles.selectedRow : ""
                  }`}
                  onClick={() => handleRowClick(gap.originalIndex || 0)}
                >
                  {/* GAP DETAILS */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.gapDetailsCell}`}
                      rowSpan={gap.rowSpan}
                    >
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

                  {/* EVIDENCE */}
                  <td className={`${styles.tableCell} ${styles.evidenceCell}`}>
                    <div className={styles.evidenceSection}>
                      <div className={styles.evidenceLabel}>
                        Previous Evidence
                      </div>
                      <div className={styles.evidenceContainer}>
                        {Array.isArray(gap.previousEvidence) &&
                        gap.previousEvidence.length > 0 ? (
                          <>
                            {gap.previousEvidence.map((evi, idx) => (
                              <>
                                <div
                                  key={idx}
                                  className={styles.evidenceLink}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEvidenceClick(evi.name);
                                  }}
                                >
                                  <FileText className={styles.viewIcon} />
                                  <span className={styles.evidenceText}>
                                    {evi.name}
                                  </span>
                                </div>
                                <div className={styles.evidenceDate}>
                                  Submitted:{" "}
                                  {new Date(evi.uploadedAt).toLocaleString(
                                    "en-GB",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                      hour12: true,
                                    }
                                  )}
                                </div>
                              </>
                            ))}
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
                            {gap.latestEvidence.map((evi, idx) => (
                              <>
                                <div
                                  key={idx}
                                  className={styles.evidenceLink}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleEvidenceClick(evi.name);
                                  }}
                                >
                                  <FileText className={styles.viewIcon} />
                                  <span className={styles.evidenceText}>
                                    {evi.name}
                                  </span>
                                </div>
                                <div className={styles.evidenceDate}>
                                  Submitted:{" "}
                                  {new Date(evi.uploadedAt).toLocaleString(
                                    "en-GB",
                                    {
                                      day: "2-digit",
                                      month: "short",
                                      year: "numeric",
                                      hour: "2-digit",
                                      minute: "2-digit",
                                      hour12: true,
                                    }
                                  )}
                                </div>
                              </>
                            ))}
                          </>
                        ) : (
                          <div className={styles.noEvidenceText}>
                            No evidence submitted
                          </div>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* ASSESSOR */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.assessorCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      <div className={styles.assessorContainer}>
                        <div className={styles.assessorAvatar}>
                          <UserRound size={14} />
                        </div>
                        <div className={styles.assessorName}>
                          {gap.AEInternalAssessorName}
                        </div>
                      </div>
                    </td>
                  )}

                  {/* RESOLUTION COMMENT */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.commentCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      <div className={styles.resolutionContainer}>
                        {gap.resolutionComment && (
                          <div
                            className={styles.resolutionText}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedComment(gap.resolutionComment);
                              console.log(
                                "Selected comment:",
                                gap.resolutionComment
                              );
                              setOpenCommentModal(true);
                            }}
                          >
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

                  {/* STATUS */}
                  {gap.isFirstInGroup && (
                    <td
                      className={`${styles.tableCell} ${styles.statusCell}`}
                      rowSpan={gap.rowSpan}
                    >
                      {getStatusChip(gap.Status)}
                    </td>
                  )}

                  {/* ACTION */}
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
      {openCommentModal && (
        <CommentModal
          selectedComment={selectedComment}
          setOpenCommentModal={setOpenCommentModal}
        />
      )}
    </div>
  );
};

export default GapManagementComponent;
