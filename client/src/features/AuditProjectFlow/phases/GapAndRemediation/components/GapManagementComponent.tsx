import { useEffect, useState } from "react";
import { Search, ChevronDown, Eye } from "lucide-react";
import GapsTabs from "./GapsTabs";
import styles from "./styles/GapManagementComponent.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { AlertTriangle } from "lucide-react";
import { AppDispatch, RootState } from "../../../../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { fetchGapsRemediation } from "../../../../../redux/GapsRemediationSlice";
import useAxios from "../../../../../api/useAxios";
const GapManagementComponent = () => {
  const axiosInstance = useAxios();
  const dispatch: AppDispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [requirementFilter, setRequirementFilter] = useState("Req 1");
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const { totalNoOfGaps, selectedReqNo, gapRemediationData } = useSelector(
    (state: RootState) => state.gapsRemediation
  );
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  console.log("totalNoOfGaps", gapRemediationData);

  useEffect(() => {
    dispatch(
      fetchGapsRemediation({
        projectId: selectedProject?._id ?? "",
        reqNo: selectedReqNo ?? "",
        axiosInstance,
      })
    );
  },[dispatch]);
 

  const handleRowClick = (index: number) => {
    setSelectedRow(selectedRow === index ? null : index);
  };

  const getStatusChip = (status: string, color: string) => {
    const colorClass =
      color === "success" ? styles.statusSuccess : styles.statusWarning;
    return (
      <span className={`${styles.statusChip} ${colorClass}`}>{status}</span>
    );
  };

  const filteredData = gapRemediationData.filter((gap) => {
    const matchesSearch =
      gap.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      // gap.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gap.controlNo.toLowerCase().includes(searchTerm.toLowerCase());
    // const matchesStatus =
    //   statusFilter === "All Status" || gap.status === statusFilter;
    return matchesSearch 
  });
const flattenedGaps = filteredData.flatMap((item) =>
  item.identifiedGaps?.length > 0
    ? item.identifiedGaps.map((gap, i) => ({
        id: `GAP-${String(i + 1).padStart(3, "0")}`,
        description: gap?.gapDesc || "No description available",
        controlReference: item.controlNo || "N/A",
        AEInternalAssessor: item.AEInternalAssessor || "N/A",
        previousEvidence: "No previous evidence",
        previousDate: "",
        latestEvidence: "No evidence submitted",
        latestDate: "",
        resolutionComments: "",
        resolutionDate: "",
        originalId: gap._id,
      }))
    : [
        {
          id: "GAP-000",
          description: "No gaps identified",
          controlReference: item.controlNo || "N/A",
          AEInternalAssessor: item.AEInternalAssessor || "N/A",
          previousEvidence: "No previous evidence",
          previousDate: "",
          latestEvidence: "No evidence submitted",
          latestDate: "",
          resolutionComments: "",
          resolutionDate: "",
          originalId: item.id,
        },
      ]
);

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
      <GapsTabs totalNoOfGaps={totalNoOfGaps} />
      <div className={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <h1 className={styles.title}>Identified Gaps ({0})</h1>
          <SelectDropdown
            title="Requirement"
            options={[
              "Requirement: Req 1",
              "Requirement: Req 2",
              "Requirement: Req 3",
            ]}
            value={requirementFilter}
            onChange={(e) => setRequirementFilter(e.target.value)}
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
              <option value="All Status">All Status</option>
              <option value="Pending Client">Pending Client</option>
              <option value="Pending QSA">Pending QSA</option>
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
        <div className={styles.gapDescription}>{gap.description}</div>
      )}
    </td>
    <td className={styles.tableCell}>
      <div className={styles.controlRef}>{gap.controlReference}</div>
    </td>
    <td className={styles.tableCell}>
      <div className={styles.evidenceContainer}>
        {gap.previousEvidence !== "No previous evidence" ? (
          <>
            <div className={styles.evidenceLink}>
              <Eye className={styles.viewIcon} />
              <span className={styles.evidenceText}>
                {gap.previousEvidence}
              </span>
            </div>
            {gap.previousDate && (
              <div className={styles.dateText}>
                Submitted: {gap.previousDate}
              </div>
            )}
          </>
        ) : (
          <div className={styles.evidenceText}>{gap.previousEvidence}</div>
        )}
      </div>
    </td>
    <td className={styles.tableCell}>
      <div className={styles.evidenceContainer}>
        {gap.latestEvidence !== "No evidence submitted" ? (
          <>
            <div className={styles.evidenceLink}>
              <Eye className={styles.viewIcon} />
              <span className={styles.evidenceText}>
                {gap.latestEvidence}
              </span>
            </div>
            {gap.latestDate && (
              <div className={styles.dateText}>
                Submitted: {gap.latestDate}
              </div>
            )}
          </>
        ) : (
          <div className={styles.evidenceText}>{gap.latestEvidence}</div>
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
        <div className={styles.resolutionBy}>{gap.AEInternalAssessor}</div>
        <div className={styles.dateText}>{gap.resolutionDate}</div>
      </div>
    </td>
    <td className={styles.tableCell}>
      {getStatusChip("Pending Client", "Pending Client")}
    </td>
    <td className={styles.tableCell}>
      <button className={styles.resolveButton}>Resolve</button>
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
