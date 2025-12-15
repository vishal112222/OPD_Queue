import React from "react";
import styles from "./GapSubmission.module.css";
import FilterListIcon from "@mui/icons-material/FilterList";
import SortIcon from "@mui/icons-material/Sort";
import { CheckCircle, FileText } from "lucide-react";

interface GapSubmissionTableProps {
  gaps: {
    filteredGaps?: {
      department: string;
      deviceType?: string;
      deviceRef?: string;
      AEInternalAssessor?: string;
      identifiedGaps: { status: string }[];
      createDtTime: string;
      updateDtTime: string;
    }[];
  };
  currentAuditStage: string;
  rocProgress: number;
}

interface GroupedGapRow {
  department: string;
  deviceType: string;
  aeAssessor: string;
  assetReference: string;
  totalGapIdentified: number;
  gapResolved: number;
  gapPendingByAssessor: number;
  gapPendingByQSA: number;
}

const GapSubmissionTable: React.FC<GapSubmissionTableProps> = ({
  gaps,
  currentAuditStage,
  rocProgress,
}) => {
  const filtered = gaps?.filteredGaps ?? [];

  // Grouping logic – works for GAP & ROC both
  const grouped = filtered.reduce<Record<string, GroupedGapRow>>(
    (acc, item) => {
      const dept = item.deviceType || "Unknown";

      if (!acc[dept]) {
        acc[dept] = {
          department: dept,
          deviceType: item.deviceType ?? "Unknown",
          aeAssessor: item.AEInternalAssessor ?? "Not Assigned",
          assetReference: item.deviceRef ?? "N/A",
          totalGapIdentified: 0,
          gapResolved: 0,
          gapPendingByAssessor: 0,
          gapPendingByQSA: 0,
        };
      }

      const resolved = item.identifiedGaps.filter(
        (g) => g.status === "Resolved"
      ).length;
      const pendingAssessor = item.identifiedGaps.filter(
        (g) => g.status === "Pending Client"
      ).length;
      const pendingQSA = item.identifiedGaps.filter(
        (g) => g.status === "Pending QSA"
      ).length;

      acc[dept].totalGapIdentified += item.identifiedGaps.length;
      acc[dept].gapResolved += resolved;
      acc[dept].gapPendingByAssessor += pendingAssessor;
      acc[dept].gapPendingByQSA += pendingQSA;

      return acc;
    },
    {}
  );

  const data = Object.values(grouped);

  const totalGaps = data.reduce((s, r) => s + r.totalGapIdentified, 0);
  const totalResolved = data.reduce((s, r) => s + r.gapResolved, 0);
  const totalPendingAssessor = data.reduce(
    (sum: number, row: GroupedGapRow) => sum + row.gapPendingByAssessor,
    0
  );
  const totalPendingQSA = data.reduce(
    (sum: number, row: GroupedGapRow) => sum + row.gapPendingByQSA,
    0
  );

  if (currentAuditStage === "roc") {
    return (
      <div className={styles.rocContainer}>
        {/* Banner */}
        <div
          className={
            rocProgress === 100 ? styles.rocBannerDisabled : styles.rocBanner
          }
        >
          <div className={styles.rocBannerContent}>
            <CheckCircle className={styles.rocIcon} />

            <div className={styles.rocTextBlock}>
              <div className={styles.rocBannerTitle}>
                {rocProgress === 100
                  ? "ROC Successfully Completed"
                  : "All Gaps Successfully Resolved"}
              </div>

              <div className={styles.rocBannerSub}>
                All {totalGaps} identified gaps have been resolved and submitted
                for review.
              </div>
            </div>
          </div>
        </div>

        {/* ROC Table */}
        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Department</th>
                <th>AE Assessor</th>
                <th>Asset Reference</th>
                <th>Total Gap Identified</th>
                <th>Gap Resolved</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {data.map((row, i) => (
                <tr key={i}>
                  <td>{row.department}</td>
                  <td>{row.aeAssessor}</td>
                  <td>{row.assetReference}</td>

                  <td className={styles.boldNumber}>
                    {row.totalGapIdentified}
                  </td>
                  <td className={styles.greenNumber}>{row.gapResolved}</td>

                  <td>
                    <span
                      className={
                        rocProgress === 100
                          ? styles.statusPillDisabled
                          : styles.statusPillCompleted
                      }
                    >
                      <CheckCircle className={styles.check} /> Completed
                    </span>
                  </td>
                </tr>
              ))}

              <tr className={styles.totalRow}>
                <td>
                  <strong>Total</strong>
                </td>
                <td></td>
                <td></td>
                <td className={styles.boldNumber}>{totalGaps}</td>
                <td className={styles.greenNumber}>{totalResolved}</td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Gap Submission By Department</h2>

        <div className={styles.actions}>
          <button className={styles.filterButton}>
            <FilterListIcon className={styles.iconcontainer} /> Filter By
          </button>

          <button className={styles.sortButton}>
            <SortIcon className={styles.iconcontainer} /> Sort
          </button>

          <div className={styles.exportButton}>
            <FileText className={styles.fileIcon} />
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className={styles.legend}>
        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.dotGreen}`} />
          <span>Gap Resolved</span>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.dotBlue}`} />
          <span>Gap Pending by Assessor</span>
        </div>

        <div className={styles.legendItem}>
          <span className={`${styles.dot} ${styles.dotOrange}`} />
          <span>Gap Pending by QSA</span>
        </div>
      </div>

      {/* GAP Table */}
      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Department</th>
              <th>AE Assessor</th>
              <th>Asset Reference</th>
              <th>Total Gap Identified</th>
              <th>Gap Resolved</th>
              <th>Gap Pending</th>
            </tr>
          </thead>

          <tbody>
            {data.map((row, i) => (
              <tr key={i} className={styles.tablerowmain}>
                <td>{row.department}</td>
                <td>{row.aeAssessor}</td>
                <td>{row.assetReference}</td>
                <td>{row.totalGapIdentified}</td>

                <td className={styles.resolved}>{row.gapResolved}</td>

                <td>
                  <div className={styles.pendingGrid}>
                    <div className={styles.labelRow}>
                      <span className={styles.pendingLabel}>
                        Gap Pending by Assessor
                      </span>
                      <span className={styles.pendingLabel}>
                        Gap Pending by QSA
                      </span>
                    </div>

                    <div className={styles.valueRow}>
                      <span className={styles.assessorValue}>
                        {row.gapPendingByAssessor}
                      </span>
                      <span className={styles.qsaValue}>
                        {row.gapPendingByQSA}
                      </span>
                    </div>
                  </div>
                </td>
              </tr>
            ))}

            {/* Total Row */}
            <tr className={styles.totalRow}>
              <td>
                <strong>Total</strong>
              </td>
              <td></td>
              <td></td>
              <td>{totalGaps}</td>
              <td>{totalResolved}</td>
              <td>
                {" "}
                <div className={styles.totalPending}>
                  <div className={styles.totalPendingItem}>
                    <strong>{totalPendingAssessor}</strong>
                    <span className={styles.totalLabel}>
                      Pending by Assessor
                    </span>
                  </div>

                  <div className={styles.totalPendingItem}>
                    <strong>{totalPendingQSA}</strong>
                    <span className={styles.totalLabel}>Pending by QSA</span>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default GapSubmissionTable;
