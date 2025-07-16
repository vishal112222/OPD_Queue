import { useEffect } from "react";
import { Search, ChevronDown, Eye } from "lucide-react";
import GapsTabs from "./GapsTabs";
import styles from "./styles/GapManagementComponent.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { AlertTriangle } from "lucide-react";
import { AppDispatch } from "../../../../../redux/store";
import { useDispatch } from "react-redux";
import {
  fetchGapsDevices,
  fetchGapsRemediation,
  fetchOneDevicesRef,
  fetchOnestakeholderGaps,
  setIsGapRemediation,
  setSelectedReqNo,
} from "../../../../../redux/GapsRemediationSlice";
import useAxios from "../../../../../api/useAxios";
import useGapAndRemediationView from "../useGapAndRemediationView";
import { getSignedUrlAssessment } from "../../../../../api/project";
type IdentifiedGap = {
  _id: string;
  gapDesc: string;
  status: string;
  evidences: string[];
  oldEvidence: string[];
  // add other properties if needed
};

const GapManagementComponent = () => {
  const axiosInstance = useAxios();
  const dispatch: AppDispatch = useDispatch();

  const {
    setSearchTerm,
    searchTerm,
    statusFilter,
    setStatusFilter,
    requirementFilter,
    setRequirementFilter,
    selectedRow,
    totalNoOfGaps,
    selectedReqNo,
    ActiveFilter,
    selectedProject,
    handleResolveClick,
    handleRowClick,
    filteredData,
    gapRemediationDropdown,
    PendingClient,
    PendingQsa,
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

  const getStatusChip = (status: string) => {
    let colorClass = "";

    switch (status.toLowerCase()) {
      case "pending client":
        colorClass = styles.statusClient;
        break;
      case "pending qsa":
        colorClass = styles.statusQsa;
        break;
      case "yet to be sent":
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

  const setDropdownFilter = async (value: string) => {
    await dispatch(setSelectedReqNo(value));
    setRequirementFilter(value);
  };

  console.log("Filtered Data:", filteredData);
  let globalGapCounter = 1;
  const flattenedGaps = filteredData.flatMap((item) =>
    Array.isArray(item.identifiedGaps) && item.identifiedGaps.length > 0
      ? (item.identifiedGaps as unknown as IdentifiedGap[]).map((gap) => {
          const previousEvidences = gap.oldEvidence;
          const latestEvidences = gap.evidences || [];

          return {
            id: `GAP-${String(globalGapCounter++).padStart(3, "0")}`,
            description: gap?.gapDesc || "No description available",
            controlReference: item.controlNo || "N/A",
            AEInternalAssessor: item.AEInternalAssessor || "N/A",
            Status: gap.status,
            previousEvidence: previousEvidences,
            previousDate: "",
            latestEvidence: latestEvidences,
            latestDate: "",
            resolutionComments: "",
            resolutionDate: "",
            originalId: gap._id,
            ReqNo: item.reqNo,
            subReqNo: item.subReqNo,
          };
        })
      : [
          {
            id: `GAP-${String(globalGapCounter++).padStart(3, "0")}`,
            description: "No gaps identified",
            controlReference: item.controlNo || "N/A",
            AEInternalAssessor: item.AEInternalAssessor || "N/A",
            Status: item.status,
            previousEvidence: [],
            previousDate: "",
            latestEvidence: [],
            latestDate: "",
            resolutionComments: "",
            resolutionDate: "",
            originalId: item.id,
            ReqNo: item.reqNo,
            subReqNo: item.subReqNo,
          },
        ]
  );

  const handleEvidenceClick = async (evidenceUrl: string) => {
    try {
      const response = await getSignedUrlAssessment(axiosInstance, evidenceUrl);
      const signedUrl = response.data;
      console.log("Signed URL:", response.data);
      window.open(signedUrl, "_blank"); // Open in new tab
    } catch (error) {
      console.error("Error fetching signed URL:", error);
    }
  };

  return (
    <div className={styles.container}>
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
      <GapsTabs
        totalNoOfGaps={totalNoOfGaps}
        PendingClient={PendingClient}
        PendingQsa={PendingQsa}
      />
      <div className={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <h1 className={styles.title}>Identified Gaps ({0})</h1>
          <SelectDropdown
            title={gapRemediationDropdown.title}
            options={gapRemediationDropdown.options || []}
            value={requirementFilter}
            onChange={(e) => setDropdownFilter(e.target.value)}
          />
        </div>
        <div className={styles.controls}>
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
          <div className={styles.dropdown}>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className={styles.statusSelect}
            >
              <option value="all status">All Status</option>
              <option value="pending client">Pending Client</option>
              <option value="pending qsa">Pending QSA</option>
              <option value="yet to be sent">Yet to be Sent</option>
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
              <th>GAP DESCRIPTION</th>
              <th>CONTROL REFERENCE</th>
              <th>PREVIOUS EVIDENCE</th>
              <th>LATEST EVIDENCE</th>
              <th>RESOLUTION COMMENTS BY QSA INTERNAL ASSESSOR</th>
              <th>STATUS</th>
              <th>ACTIONS</th>
            </tr>
          </thead>
        </table>
        <div className={styles.scrollBody}>
          <table className={styles.table}>
            <tbody>
              {flattenedGaps.map((gap, index) => (
                <tr
                  key={gap.originalId || index}
                  className={`${styles.tableRow} ${
                    selectedRow === index ? styles.selectedRow : ""
                  }`}
                  onClick={() => handleRowClick(index)}
                >
                  <td className={styles.tableCell}>
                    <div className={styles.gapId}>{gap.id}</div>
                    {gap.description && (
                      <div className={styles.gapDescription}>
                        {gap.description}
                      </div>
                    )}
                  </td>
                  <td className={styles.tableCell}>
                    <div className={styles.controlRef}>
                      {gap.controlReference}
                    </div>
                  </td>
                  <td className={styles.tableCell}>
                    <div className={styles.evidenceContainer}>
                      {Array.isArray(gap.previousEvidence) &&
                      gap.previousEvidence.length > 0 ? (
                        <>
                          <div className={styles.evidenceLink}>
                            <Eye className={styles.viewIcon} />
                            <span className={styles.evidenceText}>
                              {gap.previousEvidence.map((evidence, idx) => (
                                <div
                                  key={idx}
                                  className={styles.evidenceLink}
                                  onClick={() => handleEvidenceClick(evidence)}
                                  style={{
                                    cursor: "pointer",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "4px",
                                  }}
                                >
                                  <Eye className={styles.viewIcon} />
                                  <span className={styles.evidenceText}>
                                    {evidence}
                                  </span>
                                </div>
                              ))}
                            </span>
                          </div>
                          {gap.previousDate && (
                            <div className={styles.dateText}>
                              Submitted: {gap.previousDate}
                            </div>
                          )}
                        </>
                      ) : (
                        <span className={styles.evidenceText}>
                          No previous evidence
                        </span>
                      )}
                    </div>
                  </td>

                  <td className={styles.tableCell}>
                    <div className={styles.evidenceContainer}>
                      {Array.isArray(gap.latestEvidence) &&
                      gap.latestEvidence.length > 0 ? (
                        gap.latestEvidence.map((evidence, idx) => (
                          <div
                            key={idx}
                            className={styles.evidenceLink}
                            onClick={() => handleEvidenceClick(evidence)}
                          >
                            <Eye className={styles.viewIcon} />
                            <span className={styles.evidenceText}>
                              {evidence}
                            </span>
                          </div>
                        ))
                      ) : (
                        <div className={styles.evidenceText}>
                          No evidence submitted
                        </div>
                      )}
                    </div>
                  </td>

                  <td className={styles.tableCell}>
                    <div className={styles.resolutionContainer}>
                      {gap.resolutionComments && (
                        <div className={styles.resolutionText}>
                          {gap.resolutionComments}
                        </div>
                      )}
                      <div className={styles.resolutionBy}>
                        {gap.AEInternalAssessor}
                      </div>
                      <div className={styles.dateText}>
                        {gap.resolutionDate}
                      </div>
                    </div>
                  </td>
                  <td className={styles.tableCell}>
                    {getStatusChip(gap.Status)}
                  </td>

                  <td className={styles.tableCell}>
                    <button
                      className={styles.resolveButton}
                      onClick={() => {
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
