import React from 'react'
import styles from "../styles/ContactInfo.module.css";

const QuarterlyScan:React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <form onSubmit={() => {}} className={styles.form}>
            <h3 className={styles.subsectionTitle}>5	Quarterly Scan Results</h3>
            <h3 className={styles.subsectionTitle}>
                5.1	Quarterly External Scan Results 
            </h3>
            <p className={styles.info}>
                Identify each quarterly ASV scan performed within the last 12 months in the table below. Refer to PCI DSS Requirement 11.3.2 for information about initial PCI DSS assessments against the ASV scan requirements.
            </p>
            <div className={styles.tableContainer}>
            <table className={styles.assessmentTable}> 
                <thead>
                    <tr className={styles.headerRow}>    
                        <th className={styles.headerCell}>Date of the Scan(s)</th>
                        <th className={styles.headerCell}>Name of ASV 
that Performed the Scan
</th>
                        <th className={styles.headerCell}>Were any vulnerabilities found that resulted in a failed initial scan?</th>
                        <th className={styles.headerCell}>For all scans resulting in a Fail, provide date(s) of re-scans showing that the vulnerabilities have been corrected</th>
                    </tr>
                    </thead>
                <tbody>
                    <tr className={styles.evenRow}>
                        <td>
                          <input
                            type="text"
                            name="QuarterlyASVScanDates"
                            className={styles.input}
                          />
                        </td>    
                        <td>
                          <input
                            type="text"
                            name="ASVNamePerformingScan"
                            className={styles.input}
                          />
                        </td>
                        <td>
                          <input
                            type="checkbox"
                            name="VulnerabilitiesFoundFailedInitialScan_Yes"
                            className={styles.input}
                          />
                          <span className={styles.checkboxLabel}>Yes</span>
                          <input
                            type="checkbox"
                            name="VulnerabilitiesFoundFailedInitialScan_No"
                            className={styles.input}
                          />
                          <span className={styles.checkboxLabel}>No</span>
                        </td>
                        <td>
                          <input
                            type="text"
                            name="RescanDatesAfterVulnerabilitiesCorrected"
                            className={styles.input}
                          />
                        </td>
                    </tr>
                </tbody>
            </table>
            </div>
            <div className={styles.fieldGroup}>
            <div className={styles.inputGroup}>
                <label className={styles.label}>Indicate whether this is the assessed entity’s initial PCI DSS assessment against the ASV scan requirements.</label>
                <div className={styles.checkboxContainer}>
                    <input
                        type="checkbox"
                        name="Initial_Assessment_Yes"
                        className={styles.input}
                    /> <span className={styles.checkboxLabel}>
                    Yes
                    </span>
                    <input
                        type="checkbox"
                        name="Initial_Assessment_No"
                        className={styles.input}
                    /> <span className={styles.checkboxLabel}>
                    No
                    </span>
                </div>
            </div>
            <div className={styles.inputGroup}>
                <label className={styles.label}>If yes, Identify the name of the document the assessor verified to include the entity’s documented policies and procedures requiring scanning at least once every three months going forward.</label>
                <input
                    type="text"
                    name="QuarterlyScanDocName"
                    className={styles.input}
                />
            </div>
            <div className={styles.inputGroup}>
                <label className={styles.label}>Assessor comments, if applicable:</label>
                <input
                    type="text"
                    name="External_Scan_AssessorComments"
                    className={styles.input}
                />
            </div>
            </div>
            <h3 className={styles.subsectionTitle}>5.2	Attestations of Scan Compliance</h3>
            <p className={styles.info}>
               The scans must cover all externally accessible (Internet-facing) IP addresses in existence at the entity, in accordance with the PCI DSS Approved Scanning Vendors (ASV) Program Guide.
            </p>
            <div className={styles.fieldGroup}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Indicate whether the ASV and the assessed entity completed the Attestations of Scan Compliance, confirming that all externally accessible (Internet-facing) IP addresses in existence at the entity were appropriately scoped for the ASV scans.</label>
                    <div className={styles.checkboxContainer}>
                    <input
                        type="checkbox"
                        name="isASVScanCompliant_Yes"
                        className={styles.input}
                    /><span className={styles.checkboxLabel}>
                        Yes
                    </span>
                    <input
                        type="checkbox"
                        name="isASVScanCompliant_No"
                        className={styles.input}
                    /><span className={styles.checkboxLabel}>
                        No
                    </span>
                    </div>
                </div>
            </div>
            <h3 className={styles.subsectionTitle}>5.3	Quarterly Internal Scan Results </h3>
            <p className={styles.info}>
                In the table below identify each quarterly internal vulnerability scan performed within the last 12 months. 
            </p>

            <div className={styles.tableContainer}>
            <table className={styles.assessmentTable}>
                <thead>
                    <tr className={styles.headerRow}>
                        <th className={styles.headerCell}>Date of the Scan(s)</th>
                        <th className={styles.headerCell}>Was the scan performed via authenticated scanning?</th>
                        <th className={styles.headerCell}>Were any high-risk or critical vulnerabilities per the entity’s vulnerability risk rankings at Requirement 6.3.1 found?</th>
                        <th className={styles.headerCell}>For all scans where high-risk or critical vulnerabilities were found, provide date(s) of re-scans showing that the vulnerabilities have been corrected.</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className={styles.evenRow}>
                        <td>
                          <input
                            type="text"
                            name="QuarterlyInternalVulnerabilityScanDates"
                            className={styles.input}
                          />
                        </td>    
                        <td>
                          <input
                            type="checkbox"
                            name="AuthenticatedScanPerformed_Yes"
                            className={styles.input}
                          />
                          <span className={styles.checkboxLabel}>Yes</span>
                          <input
                            type="checkbox"
                            name="AuthenticatedScanPerformed_No"
                            className={styles.input}
                          />
                          <span className={styles.checkboxLabel}>No</span>
                        </td>
                        <td>
                          <input
                            type="checkbox"
                            name="HighRiskCriticalVulnerabilitiesFound_Yes"
                            className={styles.input}
                          />
                          <span className={styles.checkboxLabel}>Yes</span>
                          <input
                            type="checkbox"
                            name="HighRiskCriticalVulnerabilitiesFound_No"
                            className={styles.input}
                          />
                          <span className={styles.checkboxLabel}>No</span>
                        </td>
                        <td>
                          <input
                            type="text"
                            name="RescanDates_CorrectedVulnerabilities"
                            className={styles.input}
                          />
                        </td>
                    </tr>
                </tbody>
            </table>
            </div>

            <div className={styles.fieldGroup}>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Indicate if this is the assessed entity’s initial PCI DSS assessment against the internal scan requirements.</label>
                    <div className={styles.checkboxContainer}>
                    <input
                        type="checkbox"
                        name="Internal_InitialCompliant_Yes"
                        className={styles.input}
                    /><span className={styles.checkboxLabel}>
                        Yes
                    </span>
                    <input
                        type="checkbox"
                        name="Internal_InitialCompliant_No"
                        className={styles.input}
                    /><span className={styles.checkboxLabel}>
                        No
                    </span>
                    </div>
                    </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>If yes, Identify the name of the document the assessor verified to include the entity’s documented policies and procedures requiring scanning at least once every three months going forward.</label>
                    <input
                        type="text"
                        name="InternalScanPolicyDocName"
                        className={styles.input}
                    />
                </div>
                <div className={styles.inputGroup}>
                    <label className={styles.label}>Assessor comments, if applicable:</label>
                    <input
                        type="text"
                        name="Internal_Scan_AssessorComments"
                        className={styles.input}
                    />
                </div>
            </div>
        </form>
    </div>
    </div>
  )
}

export default QuarterlyScan