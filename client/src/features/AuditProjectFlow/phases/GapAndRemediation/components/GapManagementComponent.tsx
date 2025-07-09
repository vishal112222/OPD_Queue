import { useState } from "react";
import { Search, ChevronDown, Eye } from "lucide-react";
import GapsTabs from "./GapsTabs";
import styles from "./styles/GapManagementComponent.module.css";
import SelectDropdown from "../../../../../common/ui/SelectDropdown";
import { AlertTriangle } from "lucide-react";

const GapManagementComponent = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [requirementFilter, setRequirementFilter] = useState("Req 1");
  const [selectedRow, setSelectedRow] = useState<number | null>(null);

  const gapData = [
    {
      id: "GAP-001",
      description: "",
      controlReference: "Control 1.2.1",
      previousEvidence: "firewall_config_v1...",
      previousDate: "10/01/2024",
      latestEvidence: "firewall_config_v...",
      latestDate: "10/01/2024",
      resolutionComments: "",
      resolutionBy: "Rajesh Kumar",
      resolutionDate: "10/01/2024",
      status: "Pending Client",
      statusColor: "success",
    },
    {
      id: "GAP-002",
      description: "",
      controlReference: "Control 3.4.1",
      previousEvidence: "No previous evidence",
      previousDate: "",
      latestEvidence: "encryption_key_r...",
      latestDate: "10/01/2024",
      resolutionComments:
        "Comprehensive key management policy implementation. All requirements satisfied.",
      resolutionBy: "Priya Sharma",
      resolutionDate: "10/01/2024",
      status: "Pending QSA",
      statusColor: "warning",
    },
    {
      id: "GAP-003",
      description:
        "System logs for each company are stored in different locations which makes it difficult to analyze a specific telemetry and to find patterns.",
      controlReference: "Control 7.1.2",
      previousEvidence: "access_matrix_d...",
      previousDate: "",
      latestEvidence: "No evidence submitted",
      latestDate: "",
      resolutionComments: "",
      resolutionBy: "Amit Patel",
      resolutionDate: "12/01/2024",
      status: "Pending QSA",
      statusColor: "warning",
    },
    {
      id: "GAP-004",
      description: "",
      controlReference: "Control 11.2.1",
      previousEvidence: "vuln_scan_q4.pdf",
      previousDate: "",
      latestEvidence: "vuln_scan_q4_de...",
      latestDate: "10/01/2024",
      resolutionComments: "",
      resolutionBy: "Rajesh Kumar",
      resolutionDate: "17/01/2024",
      status: "Pending Client",
      statusColor: "success",
    },
    {
      id: "GAP-005",
      description: "",
      controlReference: "Control 12.10.1",
      previousEvidence: "No previous evidence",
      previousDate: "",
      latestEvidence: "No evidence submitted",
      latestDate: "",
      resolutionComments: "",
      resolutionBy: "Priya Sharma",
      resolutionDate: "16/01/2024",
      status: "Pending QSA",
      statusColor: "warning",
    },
  ];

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

  const filteredData = gapData.filter((gap) => {
    const matchesSearch =
      gap.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gap.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      gap.controlReference.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      statusFilter === "All Status" || gap.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
      <GapsTabs />
      <div className={styles.header}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <h1 className={styles.title}>Identified Gaps ({gapData.length})</h1>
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
              {filteredData.map((gap, index) => (
                <tr
                  key={gap.id}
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
                        <div className={styles.evidenceText}>
                          {gap.previousEvidence}
                        </div>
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
                        <div className={styles.evidenceText}>
                          {gap.latestEvidence}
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
                        {gap.resolutionBy}
                      </div>
                      <div className={styles.dateText}>
                        {gap.resolutionDate}
                      </div>
                    </div>
                  </td>
                  <td className={styles.tableCell}>
                    {getStatusChip(gap.status, gap.statusColor)}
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
