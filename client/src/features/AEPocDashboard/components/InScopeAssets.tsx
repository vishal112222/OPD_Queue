import React from "react";
import styles from "./InScopeAssets.module.css";
import { Server, Database, ShieldCheck, Globe } from "lucide-react";

interface AssetItem {
  title: string;
  type: string;
  justification: string;
  icon: React.ReactNode;
}

const assetsData: AssetItem[] = [
  {
    title: "Payment Gateway Server",
    type: "Server",
    justification:
      "Processes and stores cardholder data. Critical component identified through network flow analysis.",
    icon: <Server className={styles.assetIcon} />,
  },
  {
    title: "Database Server – DB01",
    type: "Database",
    justification:
      "Stores customer payment information and transaction records. Contains PAN data in encrypted format.",
    icon: <Database className={styles.assetIcon} />,
  },
  {
    title: "Firewall – FW-DMZ-01",
    type: "Firewall",
    justification:
      "Protects CDE perimeter. Controls traffic flow between payment systems and external networks.",
    icon: <ShieldCheck className={styles.assetIcon} />,
  },
  {
    title: "Web Application - Checkout",
    type: "Application",
    justification:
      "Captures payment card data during customer checkout process. Front-end interface for payment processing.",
    icon: <Globe className={styles.assetIcon} />,
  },
];

const InScopeAssets = () => {
  return (
    <div className={styles.container}>
      <div className={styles.headRow}>
        <h2 className={styles.heading}>In Scope Assets</h2>
        <button className={styles.aiBtn}>AI-Identified Assets</button>
      </div>

      {assetsData.map((asset, idx) => (
        <div className={styles.assetCard} key={idx}>
          <div className={styles.assetTop}>
            {asset.icon}
            <p className={styles.assetTitle}>{asset.title}</p>
            <span className={styles.assetTag}>{asset.type}</span>
          </div>

          <div className={styles.aiJustification}>
            <span className={styles.aiLabel}>AI Justification:</span>
            <p className={styles.justificationText}>{asset.justification}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default InScopeAssets;
