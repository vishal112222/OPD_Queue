import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../../../redux/store";
import { setHeading } from "../../../../../redux/headingSlice";
import styles from "./ScopeDocuments.module.css";
// import React from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { RootState } from "../../../../../redux/store";
// import { setActiveTab } from "../../../../../redux/scopingSlice";
// import styles from "./ScopeDocuments.module.css";

const headings = [
  "Objective",
  "Business Overview",
  "CDE",
  "Connected Systems",
  "Third-Party Services",
  "Out-of-Scope Systems",
  "Data Flows",
  "Risk Assessment",
];


const ScopeDocuments: React.FC = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state: RootState) => state.scoping.activeTab);

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        {headings.map((heading) => (
          <div
            key={heading}
            className={`${styles.sidebarItem} ${activeTab === heading ? styles.active : ""}`}
            onClick={() => dispatch(setHeading(heading))}
          >
            {heading}
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <h2>{activeTab}</h2>
        <h3>1. Objective</h3>
        <p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p>
        <h3>2. Business Overview</h3>
        <ul>
        <li><strong>Business Type:</strong> [e.g., E-commerce, Retail, Financial Services]</li>
        <li><strong>Payment Channels:</strong> [List of channels, e.g., Online Payments, POS]</li>
        <li><strong>Compliance Requirements:</strong> PCI DSS [version], applicable to [specific goals].</li>
        </ul>
        <h3>3. In-Scope Systems and Assets</h3>
      <h4>3.1 Cardholder Data Environment (<em>CDE</em>)</h4>
      <ul>
        <li><strong>Network Segments:</strong> [Production Network, DMZ]</li>
        <li><strong>Systems:</strong></li>
        <ul>
          <li>POS Devices</li>
          <li>Payment Gateway</li>
          <li>E-commerce Platform</li>
        </ul>
        <li><strong>Databases:</strong> [List of databases storing cardholder data]</li>
      </ul>
      <h4>3.2 Connected Systems</h4>
      <ul>
        <li>Active Directory Servers</li>
        <li>Monitoring Tools</li>
        <li>Backup Systems</li>
      </ul>
      <h4>3.3 Third-Party Services</h4>
      <ul>
        <li>[e.g., Payment Processors, Cloud Hosting Providers]</li>
      </ul>
      <h3>4. Out-of-Scope Systems</h3>
      <p>Systems and processes excluded due to segmentation or unrelated to cardholder data:</p>
      <ul>
        <li>Corporate Email Systems</li>
        <li>HR Management Platforms</li>
      </ul>
      </div>
    </div>
  );
};

export default ScopeDocuments;
