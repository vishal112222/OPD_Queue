import React from 'react';
import styles from "../styles/ContactInfo.module.css";
import { useQuarterlyScanForm } from '../hooks/useQuarterlyScan';

const QuarterlyScan: React.FC = () => {
  const {
    formData,
    errors,
    handleInputChange,
    handleCheckboxChange,
    handleSubmit,
    resetForm
  } = useQuarterlyScanForm();

  return (
    <div className={styles.container}>
      <div className={styles.section}>
        <form onSubmit={handleSubmit} className={styles.form}>
          <h3 className={styles.subsectionTitle}>5 Quarterly Scan Results</h3>
          
          <h3 className={styles.subsectionTitle}>
            5.1 Quarterly External Scan Results 
          </h3>
          
          <p className={styles.info}>
            Identify each quarterly ASV scan performed within the last 12 months in the table below. 
            Refer to PCI DSS Requirement 11.3.2 for information about initial PCI DSS assessments against the ASV scan requirements.
          </p>
          
          <div className={styles.tableContainer}>
            <table className={styles.assessmentTable}> 
              <thead>
                <tr className={styles.headerRow}>    
                  <th className={styles.headerCell}>Date of the Scan(s)</th>
                  <th className={styles.headerCell}>Name of ASV that Performed the Scan</th>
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
                      value={formData.QuarterlyASVScanDates}
                      onChange={(e) => handleInputChange('QuarterlyASVScanDates', e.target.value)}
                      className={`${styles.input} ${errors.QuarterlyASVScanDates ? styles.error : ''}`}
                      placeholder="Enter scan dates"
                    />
                    {errors.QuarterlyASVScanDates && (
                      <div className={styles.errorMessage}>{errors.QuarterlyASVScanDates}</div>
                    )}
                  </td>    
                  <td>
                    <input
                      type="text"
                      name="ASVNamePerformingScan"
                      value={formData.ASVNamePerformingScan}
                      onChange={(e) => handleInputChange('ASVNamePerformingScan', e.target.value)}
                      className={`${styles.input} ${errors.ASVNamePerformingScan ? styles.error : ''}`}
                      placeholder="Enter ASV name"
                    />
                    {errors.ASVNamePerformingScan && (
                      <div className={styles.errorMessage}>{errors.ASVNamePerformingScan}</div>
                    )}
                  </td>
                  <td>
                    <div>
                      <input
                        type="checkbox"
                        name="VulnerabilitiesFoundFailedInitialScan_Yes"
                        checked={formData.VulnerabilitiesFoundFailedInitialScan_Yes}
                        onChange={(e) => handleCheckboxChange('VulnerabilitiesFoundFailedInitialScan_Yes', e.target.checked)}
                        className={styles.input}
                      />
                      <span className={styles.checkboxLabel}>Yes</span>
                      <input
                        type="checkbox"
                        name="VulnerabilitiesFoundFailedInitialScan_No"
                        checked={formData.VulnerabilitiesFoundFailedInitialScan_No}
                        onChange={(e) => handleCheckboxChange('VulnerabilitiesFoundFailedInitialScan_No', e.target.checked)}
                        className={styles.input}
                      />
                      <span className={styles.checkboxLabel}>No</span>
                    </div>
                    {errors.VulnerabilitiesFoundFailedInitialScan_Yes && (
                      <div className={styles.errorMessage}>{errors.VulnerabilitiesFoundFailedInitialScan_Yes}</div>
                    )}
                  </td>
                  <td>
                    <input
                      type="text"
                      name="RescanDatesAfterVulnerabilitiesCorrected"
                      value={formData.RescanDatesAfterVulnerabilitiesCorrected}
                      onChange={(e) => handleInputChange('RescanDatesAfterVulnerabilitiesCorrected', e.target.value)}
                      className={styles.input}
                      placeholder="Enter rescan dates"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className={styles.fieldGroup}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Indicate whether this is the assessed entity's initial PCI DSS assessment against the ASV scan requirements.
              </label>
              <div className={styles.checkboxContainer}>
                <input
                  type="checkbox"
                  name="Initial_Assessment_Yes"
                  checked={formData.Initial_Assessment_Yes}
                  onChange={(e) => handleCheckboxChange('Initial_Assessment_Yes', e.target.checked)}
                  className={styles.input}
                />
                <span className={styles.checkboxLabel}>Yes</span>
                <input
                  type="checkbox"
                  name="Initial_Assessment_No"
                  checked={formData.Initial_Assessment_No}
                  onChange={(e) => handleCheckboxChange('Initial_Assessment_No', e.target.checked)}
                  className={styles.input}
                />
                <span className={styles.checkboxLabel}>No</span>
              </div>
              {errors.Initial_Assessment_Yes && (
                <div className={styles.errorMessage}>{errors.Initial_Assessment_Yes}</div>
              )}
            </div>
            
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                If yes, Identify the name of the document the assessor verified to include the entity's documented policies and procedures requiring scanning at least once every three months going forward.
              </label>
              <input
                type="text"
                name="QuarterlyScanDocName"
                value={formData.QuarterlyScanDocName}
                onChange={(e) => handleInputChange('QuarterlyScanDocName', e.target.value)}
                className={styles.input}
                placeholder="Enter document name"
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label className={styles.label}>Assessor comments, if applicable:</label>
              <input
                type="text"
                name="External_Scan_AssessorComments"
                value={formData.External_Scan_AssessorComments}
                onChange={(e) => handleInputChange('External_Scan_AssessorComments', e.target.value)}
                className={styles.input}
                placeholder="Enter comments"
              />
            </div>
          </div>
          
          <h3 className={styles.subsectionTitle}>5.2 Attestations of Scan Compliance</h3>
          
          <p className={styles.info}>
            The scans must cover all externally accessible (Internet-facing) IP addresses in existence at the entity, 
            in accordance with the PCI DSS Approved Scanning Vendors (ASV) Program Guide.
          </p>
          
          <div className={styles.fieldGroup}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Indicate whether the ASV and the assessed entity completed the Attestations of Scan Compliance, 
                confirming that all externally accessible (Internet-facing) IP addresses in existence at the entity 
                were appropriately scoped for the ASV scans.
              </label>
              <div className={styles.checkboxContainer}>
                <input
                  type="checkbox"
                  name="isASVScanCompliant_Yes"
                  checked={formData.isASVScanCompliant_Yes}
                  onChange={(e) => handleCheckboxChange('isASVScanCompliant_Yes', e.target.checked)}
                  className={styles.input}
                />
                <span className={styles.checkboxLabel}>Yes</span>
                <input
                  type="checkbox"
                  name="isASVScanCompliant_No"
                  checked={formData.isASVScanCompliant_No}
                  onChange={(e) => handleCheckboxChange('isASVScanCompliant_No', e.target.checked)}
                  className={styles.input}
                />
                <span className={styles.checkboxLabel}>No</span>
              </div>
              {errors.isASVScanCompliant_Yes && (
                <div className={styles.errorMessage}>{errors.isASVScanCompliant_Yes}</div>
              )}
            </div>
          </div>
          
          <h3 className={styles.subsectionTitle}>5.3 Quarterly Internal Scan Results</h3>
          
          <p className={styles.info}>
            In the table below identify each quarterly internal vulnerability scan performed within the last 12 months.
          </p>

          <div className={styles.tableContainer}>
            <table className={styles.assessmentTable}>
              <thead>
                <tr className={styles.headerRow}>
                  <th className={styles.headerCell}>Date of the Scan(s)</th>
                  <th className={styles.headerCell}>Was the scan performed via authenticated scanning?</th>
                  <th className={styles.headerCell}>Were any high-risk or critical vulnerabilities per the entity's vulnerability risk rankings at Requirement 6.3.1 found?</th>
                  <th className={styles.headerCell}>For all scans where high-risk or critical vulnerabilities were found, provide date(s) of re-scans showing that the vulnerabilities have been corrected.</th>
                </tr>
              </thead>
              <tbody>
                <tr className={styles.evenRow}>
                  <td>
                    <input
                      type="text"
                      name="QuarterlyInternalVulnerabilityScanDates"
                      value={formData.QuarterlyInternalVulnerabilityScanDates}
                      onChange={(e) => handleInputChange('QuarterlyInternalVulnerabilityScanDates', e.target.value)}
                      className={`${styles.input} ${errors.QuarterlyInternalVulnerabilityScanDates ? styles.error : ''}`}
                      placeholder="Enter scan dates"
                    />
                    {errors.QuarterlyInternalVulnerabilityScanDates && (
                      <div className={styles.errorMessage}>{errors.QuarterlyInternalVulnerabilityScanDates}</div>
                    )}
                  </td>    
                  <td>
                    <div>
                      <input
                        type="checkbox"
                        name="AuthenticatedScanPerformed_Yes"
                        checked={formData.AuthenticatedScanPerformed_Yes}
                        onChange={(e) => handleCheckboxChange('AuthenticatedScanPerformed_Yes', e.target.checked)}
                        className={styles.input}
                      />
                      <span className={styles.checkboxLabel}>Yes</span>
                      <input
                        type="checkbox"
                        name="AuthenticatedScanPerformed_No"
                        checked={formData.AuthenticatedScanPerformed_No}
                        onChange={(e) => handleCheckboxChange('AuthenticatedScanPerformed_No', e.target.checked)}
                        className={styles.input}
                      />
                      <span className={styles.checkboxLabel}>No</span>
                    </div>
                    {errors.AuthenticatedScanPerformed_Yes && (
                      <div className={styles.errorMessage}>{errors.AuthenticatedScanPerformed_Yes}</div>
                    )}
                  </td>
                  <td>
                    <div>
                      <input
                        type="checkbox"
                        name="HighRiskCriticalVulnerabilitiesFound_Yes"
                        checked={formData.HighRiskCriticalVulnerabilitiesFound_Yes}
                        onChange={(e) => handleCheckboxChange('HighRiskCriticalVulnerabilitiesFound_Yes', e.target.checked)}
                        className={styles.input}
                      />
                      <span className={styles.checkboxLabel}>Yes</span>
                      <input
                        type="checkbox"
                        name="HighRiskCriticalVulnerabilitiesFound_No"
                        checked={formData.HighRiskCriticalVulnerabilitiesFound_No}
                        onChange={(e) => handleCheckboxChange('HighRiskCriticalVulnerabilitiesFound_No', e.target.checked)}
                        className={styles.input}
                      />
                      <span className={styles.checkboxLabel}>No</span>
                    </div>
                    {errors.HighRiskCriticalVulnerabilitiesFound_Yes && (
                      <div className={styles.errorMessage}>{errors.HighRiskCriticalVulnerabilitiesFound_Yes}</div>
                    )}
                  </td>
                  <td>
                    <input
                      type="text"
                      name="RescanDates_CorrectedVulnerabilities"
                      value={formData.RescanDates_CorrectedVulnerabilities}
                      onChange={(e) => handleInputChange('RescanDates_CorrectedVulnerabilities', e.target.value)}
                      className={styles.input}
                      placeholder="Enter rescan dates"
                    />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className={styles.fieldGroup}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Indicate if this is the assessed entity's initial PCI DSS assessment against the internal scan requirements.
              </label>
              <div className={styles.checkboxContainer}>
                <input
                  type="checkbox"
                  name="Internal_InitialCompliant_Yes"
                  checked={formData.Internal_InitialCompliant_Yes}
                  onChange={(e) => handleCheckboxChange('Internal_InitialCompliant_Yes', e.target.checked)}
                  className={styles.input}
                />
                <span className={styles.checkboxLabel}>Yes</span>
                <input
                  type="checkbox"
                  name="Internal_InitialCompliant_No"
                  checked={formData.Internal_InitialCompliant_No}
                  onChange={(e) => handleCheckboxChange('Internal_InitialCompliant_No', e.target.checked)}
                  className={styles.input}
                />
                <span className={styles.checkboxLabel}>No</span>
              </div>
              {errors.Internal_InitialCompliant_Yes && (
                <div className={styles.errorMessage}>{errors.Internal_InitialCompliant_Yes}</div>
              )}
            </div>
            
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                If yes, Identify the name of the document the assessor verified to include the entity's documented policies and procedures requiring scanning at least once every three months going forward.
              </label>
              <input
                type="text"
                name="InternalScanPolicyDocName"
                value={formData.InternalScanPolicyDocName}
                onChange={(e) => handleInputChange('InternalScanPolicyDocName', e.target.value)}
                className={styles.input}
                placeholder="Enter document name"
              />
            </div>
            
            <div className={styles.inputGroup}>
              <label className={styles.label}>Assessor comments, if applicable:</label>
              <input
                type="text"
                name="Internal_Scan_AssessorComments"
                value={formData.Internal_Scan_AssessorComments}
                onChange={(e) => handleInputChange('Internal_Scan_AssessorComments', e.target.value)}
                className={styles.input}
                placeholder="Enter comments"
              />
            </div>
          </div>

          <div className={styles.buttonGroup}>
            <button type="submit" className={styles.submitButton}>
              Submit Form
            </button>
            <button type="button" onClick={resetForm} className={styles.resetButton}>
              Reset Form
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuarterlyScan;