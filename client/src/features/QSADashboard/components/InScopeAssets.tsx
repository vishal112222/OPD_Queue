import useDashboardQSA from "../useDashboardQSA";
import styles from "./InScopeAssets.module.css";
import { Server, Database, ShieldCheck, Router, HardDrive } from "lucide-react";

const getIconByType = (type: string) => {
  switch (type.toLowerCase()) {
    case "server":
      return <Server className={styles.assetIcon} />;
    case "database":
      return <Database className={styles.assetIcon} />;
    case "firewall":
      return <ShieldCheck className={styles.assetIcon} />;
    case "switch":
      return <Router className={styles.assetIcon} />;
    default:
      return <HardDrive className={styles.assetIcon} />;
  }
};

const InScopeAssets = () => {
  const { devices } = useDashboardQSA();

  const assetsData = devices.map((d) => ({
    title: d?.deviceRefName ?? "Unnamed Device",
    type: d?.deviceType ?? "Unknown",
    justification:
      "Processes and stores cardholder data. Critical component identified through network flow analysis.",
    icon: getIconByType(d.deviceType ?? ""),
  }));

  return (
    <div className={styles.container}>
      <div className={styles.headRow}>
        <h2 className={styles.heading}>In Scope Assets</h2>
        <button className={styles.aiBtn}>AI-Identified Assets</button>
      </div>

      {assetsData.map((asset, idx) => (
        <div className={styles.assetCard} key={idx}>
          <div className={styles.iconWrapper}>{asset.icon}</div>
          <div>
            <div className={styles.assetTop}>
                <p className={styles.assetTitle}>{asset.title}</p>
                <p className={styles.assetTag}>{asset.type}</p>
            </div>

            <div className={styles.aiJustification}>
              <span className={styles.aiLabel}>AI Justification:</span>
              <p className={styles.justificationText}>{asset.justification}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InScopeAssets;
