import { useEffect } from "react";
import { Chip } from "@mui/material";
import styles from "./AssessmentEvidenceTracker.module.css";
import { Calendar, Eye, User } from "lucide-react";
import useAssessmentDrawer from "../useAssessmentTable";
import EvidenceSelect from "./EvidenceSelect";
const AssessmentEvidenceTracker = () => {
  const {
    getEvidenceTrackerdata,
    selectedTableRow,
    setSelectedtableRow,
    activeTab,
    setActiveTab,
    categoryFilter,
    setCategoryFilter,
    requirementFilter,
    setRequirementFilter,
    assessorFilter,
    setAssessorFilter,
    filteredData,
    tabs,
    uniqueCategories,
    uniqueAssessors,
    completionPercentage,
    getStatusChip,
  } = useAssessmentDrawer();

  useEffect(() => {
    getEvidenceTrackerdata();
  }, []);


  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerContent}>
          <p>
            <span className={styles.title}>Evidence Tracker</span>
            <br />
            Payment Security Audit - Evidence Review & Documentation
          </p>
        </div>
      </div>

      <div>
        <div>
          <div className={styles.controls}>
            <div className={styles.tabs}>
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  className={`${styles.tab} ${
                    activeTab === tab.id ? styles.activeTab : ""
                  }`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  {tab.label} ({tab.count})
                </button>
              ))}
            </div>
            <p>
              Assessment submission by AE Assessor
              <Chip
                label={`${completionPercentage}%`}
                className={styles.percentageChip}
              />
            </p>
          </div>
        </div>
        <div className={styles.searchAndFilterContainer}>
          <EvidenceSelect
            value={requirementFilter}
            onChange={(e) => {
              const selected = Array.isArray(e.target.value)
                ? e.target.value[0]
                : e.target.value;

              setRequirementFilter(selected);
            }}
            title="All Requirements"
            options={Array.from({ length: 12 }, (_, i) => ({
              value: String(i + 1),
              label: `Requirement ${i + 1}`,
            }))}
          />
          <EvidenceSelect
            value={categoryFilter}
            onChange={(e) =>
              setCategoryFilter(
                Array.isArray(e.target.value)
                  ? e.target.value[0]
                  : e.target.value
              )
            }
            title="All Categories"
            options={uniqueCategories.map((cat) => ({
              value: cat,
              label: cat,
            }))}
          />

          <EvidenceSelect
            value={assessorFilter}
            onChange={(e) =>
              setAssessorFilter(
                Array.isArray(e.target.value)
                  ? e.target.value[0]
                  : e.target.value
              )
            }
            title="AE Internal Assessors"
            options={uniqueAssessors.map((assessor) => ({
              value: assessor,
              label: assessor,
            }))}
          />
        </div>
      </div>

      <div className={styles.assessmentContainer}>
        <div className={styles.tableContainer}>
          <table className={styles.table}>
            <thead className={styles.tableHeader}>
              <tr>
                <th>CONTROL ID</th>
                <th>ASSET CATEGORY</th>
                <th>ASSET REFERENCE</th>
                <th>QUESTIONNAIRE</th>
                <th>QUESTION</th>
                <th>SUBMITTED BY & DATE</th>
                <th>LATEST EVIDENCE</th>
                <th>STATUS</th>
              </tr>
            </thead>
          </table>

          <div className={styles.scrollBody}>
            <table className={styles.table}>
              <tbody>
                {filteredData.length > 0 ? (
                  filteredData.map((gap, index) => (
                    <tr
                      key={gap.id}
                      className={`${styles.tableRow} ${
                        selectedTableRow === index ? styles.selectedRow : ""
                      }`}
                      onClick={() => setSelectedtableRow(index)}
                    >
                      <td className={styles.tableCell}>{gap.id}</td>
                      <td className={styles.tableCell}>{gap.deviceType}</td>
                      <td className={styles.tableCell}>{gap.deviceRefName}</td>
                      <td className={styles.tableCell}>{gap.questionnaire}</td>
                      <td className={styles.tableCell}>{gap.question}</td>

                      <td className={styles.tableCell}>
                        <span className={styles.submittedBy}>
                          <User className={styles.userIcon} />
                          {gap.AEInternalAssessor}
                        </span>
                        <span className={styles.submittedBy}>
                          <Calendar size={20} color="#9da3ae" />
                          <p className={styles.dateText}>{gap.SubmittedOn}</p>
                        </span>
                      </td>
                      <td className={styles.tableCell}>
                        {gap.latestEvidence?.length ? (
                          gap.latestEvidence.map((evidence, idx) => (
                            <div key={idx} className={styles.evidenceLink}>
                              <Eye className={styles.viewIcon} />
                              <span className={styles.evidenceText}>
                                {evidence}
                              </span>
                            </div>
                          ))
                        ) : (
                          <span className={styles.evidenceText}>
                            No evidence submitted
                          </span>
                        )}
                      </td>
                      <td className={styles.tableCell}>
                        {getStatusChip(gap.Status)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={10} className={styles.noDataCell}>
                      No data found matching the current filters
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssessmentEvidenceTracker;
