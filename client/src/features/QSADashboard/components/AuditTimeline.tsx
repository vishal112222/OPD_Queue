import {   Search,
  Layers,
  Wrench,
  FileCheck,
  Clock,
  Play,
  CircleCheckBig
} from "lucide-react";
import styles from "./auditTimeline.module.css";
import useDashboardQSA from "../useDashboardQSA";
 
const AuditTimeline = () => {
  const {
    ended,
    started,
    scopingProgress,
    assessmentProgress,
    gapProgress,
    rocProgress,
    assesmentEnded,
    assesmentstarted,
    gapPhaseEnded,
    gapPhaseStarted,
     getConnectingLineGradient,
    getDynamicStatus
  } = useDashboardQSA();
 
  const auditPhases = [
    {
      title: "Scoping",
      desc: "Asset identification and scope definition",
      percent: scopingProgress,
      started: started,
      ended: ended,
      note: "Ends after asset identification is complete",
      icon: Search,
    },
    {
      title: "Assessment",
      desc: "Gap analysis and assessment activities",
      percent: assessmentProgress,
      started: assesmentstarted,
      ended: assesmentEnded,
      note: "Ends after Gap Report is sent",
       icon: Layers,
    },
    {
      title: "G&R",
      desc: "Gap remediation and validation",
      percent: gapProgress,
      started: gapPhaseStarted,
      ended: gapPhaseEnded,
      note: "Ends after ROC is sent for review",
      icon: Wrench,
    },
    {
      title: "ROC Submission",
      desc: "ROC Submission and Approval",
      percent: rocProgress,
      started: gapPhaseStarted,
      ended: gapPhaseEnded,
      note: "Ends when ROC is approved by all stakeholders",
      icon: FileCheck,
    },
  ];
 
 
  return (
    <div className={styles.auditcontainer}>
 
      <h3 className={styles.phasesTitle}>Audit Phases Progress</h3>
      <div className={styles.phasesContainer}>
        {auditPhases.map((phase, idx) => {
          const dynamicStatus = getDynamicStatus(phase.percent);
          return (
            <div key={idx} className={styles.phaseItem}>
              {idx < auditPhases.length - 1 && (
                <div
                  className={styles.connectingLine}
                  style={{
                    background: getConnectingLineGradient(
                      phase,
                      auditPhases[idx + 1]
                    ),
                  }}
                ></div>
              )}
              <div
                className={`${styles.phaseIcon} ${
                  dynamicStatus.status === "Pending"
                    ? styles.phaseIconPending
                    : styles.phaseIconActive
                }`}
                style={{ backgroundColor: dynamicStatus.iconBg }}
              >
                {dynamicStatus.status === "Complete" ? (
                  <CircleCheckBig className={styles.circlecheckbig} size={20} />
                ) : dynamicStatus.status === "Ongoing" ? (
                  <Play size={20} />
                ) : (
                  <Clock size={16} />
                )}
              </div>
              <div className={styles.phaseTitle} >
                <phase.icon className={styles.icon}/>  <div>{phase.title}</div> </div>
              <div className={styles.phaseDesc}>{phase.desc}</div>
              <div className={styles.phaseProgressContainer}>
                <div
                  className={styles.phaseProgressBar}
                  style={{
                    width: `${phase.percent}%`,
                    backgroundColor: dynamicStatus.progressColor,
                  }}
                ></div>
              </div>
              <div className={styles.phasePercent}>
                {phase.percent}% Complete
              </div>
              <div className={styles.phaseDates}>
                {phase.percent === 100 && phase.started && phase.ended ? (
                  <>
                    Started:{" "}
                    {new Date(phase.started).toLocaleDateString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}{" "}
                    &nbsp;&nbsp; Ended:{" "}
                    {new Date(phase.ended).toLocaleDateString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </>
                ) : phase.percent === 0 ? (
                  <>Yet to Start</>
                ) : phase.started ? (
                  <>
                    Started:{" "}
                    {new Date(phase.started).toLocaleDateString("en-IN", {
                      timeZone: "Asia/Kolkata",
                    })}
                  </>
                ) : (
                  <>In Progress</>
                )}
              </div>
 
              <div className={styles.phaseNote}>{phase.note}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
 
export default AuditTimeline;
 
 