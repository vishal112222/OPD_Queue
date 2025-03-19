import React from "react";
import styles from "./ScopeDocuments.module.css";
import { useScopeDocument  } from "../hooks/useScopeDocuments";
 
const htmlContent=`
    
        <blockquote contenteditable="true">
        <h3 id="objective">  <strong>Objective </strong></h3>
        <p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p>
        <p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p>
        <h3 id="businessOverview"  >2. Business Overview</h3>
        <ul>
        <li><strong>Business Type:</strong> [e.g., E-commerce, Retail, Financial Services]</li>
        <li><strong>Payment Channels:</strong> [List of channels, e.g., Online Payments, POS]</li>
        <li><strong>Compliance Requirements:</strong> PCI DSS [version], applicable to [specific goals].</li>
        </ul>
        <h3>3. In-Scope Systems and Assets</h3>
      <h4>3.1 Cardholder Data Environment (<em>CDE</em>)</h4><div className={styles.content}>
        <h2>{activeTab}</h2>
        <h3>1. Objective</h3>
        <p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p>
       
        <ul>
        <p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p><p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p>
        <li><strong>Business Type:</strong> [e.g., E-commerce, Retail, Financial Services]</li>
        <li><strong>Payment Channels:</strong> [List of channels, e.g., Online Payments, POS]</li>
        <li><strong>Compliance Requirements:</strong> PCI DSS [version], applicable to [specific goals].</li>
        </ul>
        <h3> <strong>3. In-Scope Systems and Assets </strong></h3>
      <h4 id="cde">3.1 Cardholder Data Environment (<em>CDE</em>)</h4><div className={styles.content}>
        <h2>{activeTab}</h2>
        <h3>1. Objective</h3>
        <p>
        To define the scope of the PCI DSS assessment for <strong>[Client Company Name]</strong>,
        identifying all assets, processes, and systems that store, process, or transmit
        cardholder data (CHD) and sensitive authentication data (SAD).
        </p>
        </blockquote >
        

`
const ScopeDocuments: React.FC = () => {
  const { activeTab, handleTabClick , headings } = useScopeDocument();
 
  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        {headings.map((heading) => (
          <div
            key={heading}
            className={`${styles.sidebarItem} ${activeTab === heading ? styles.active : ""}`}
            onClick={() => handleTabClick(heading)}
          >
            {heading}
          </div>
        ))}
      </div>
 
      {/* Main Content */}
      <div className={styles.content}>
      <div className={styles.subContent}>
        <div
          className="document-content"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />
      </div>
      <button className={styles.sendForApproval}>Send for approval</button>
    </div>
    </div>
  );
};
 
export default ScopeDocuments;
 
 