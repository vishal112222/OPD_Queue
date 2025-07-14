import React from "react";
import { useContactInfo } from "../../../../../../../../Desktop/pi-audit-management/client/src/features/Roc_Parts/Part_1/hooks/useContactInfo";
import styles from "../styles/ContactInfo.module.css";
import { ContactInfoData } from "../hooks/useContactInfo";

interface ContactInfoProps {
  onSubmit?: (data: ContactInfoData) => void;
}

const ContactInfo: React.FC<ContactInfoProps> = ({ onSubmit }) => {
  const { formData, handleInputChange, handleSubmit, errors } =
    useContactInfo(onSubmit);

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.section}>
          <h3 className={styles.sectionTitle}>Part I Assessment Overview</h3>

          <h3 className={styles.subsectionTitle}>
            1 Contact Information and Summary of Results
          </h3>

          <h4 className={styles.subsectionTitle}>1.1 Contact Information</h4>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>Assessed Entity</h5>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Company name:</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleInputChange}
                className={styles.input}
              />
              {errors.companyName && (
                <span className={styles.error}>{errors.companyName}</span>
              )}
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>DBA (doing business as):</label>
              <input
                type="text"
                name="dba"
                value={formData.dba}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Mailing address:</label>
              <input
                type="text"
                name="mailingAddress"
                value={formData.mailingAddress}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Company main website:</label>
              <input
                type="url"
                name="companyWebsite"
                value={formData.companyWebsite}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Contact name:</label>
              <input
                type="text"
                name="contactName"
                value={formData.contactName}
                onChange={handleInputChange}
                className={styles.input}
              />
              {errors.contactName && (
                <span className={styles.error}>{errors.contactName}</span>
              )}
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Contact title:</label>
              <input
                type="text"
                name="contactTitle"
                value={formData.contactTitle}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Contact phone number:</label>
              <input
                type="tel"
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Contact email address:</label>
              <input
                type="email"
                name="contactEmail"
                value={formData.contactEmail}
                onChange={handleInputChange}
                className={styles.input}
              />
              {errors.contactEmail && (
                <span className={styles.error}>{errors.contactEmail}</span>
              )}
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>
              Assessor Entity (Internal Security Assessors)
            </h5>
            <p className={styles.note}>
              Identify all Internal Security Assessors (ISAs) involved in the
              assessment. If there were none, mark as Not Applicable. (Add rows
              as needed)
            </p>

            <div className={styles.inputGroup}>
              <label className={styles.label}>ISA name:</label>
              <input
                type="text"
                name="isaName"
                value={formData.isaName}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>
              Qualified Security Assessor Company
            </h5>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Company name:</label>
              <input
                type="text"
                name="qsaCompanyName"
                value={formData.qsaCompanyName}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Mailing address:</label>
              <input
                type="text"
                name="qsaMailingAddress"
                value={formData.qsaMailingAddress}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Company website:</label>
              <input
                type="url"
                name="qsaCompanyWebsite"
                value={formData.qsaCompanyWebsite}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>
              Lead Qualified Security Assessor
            </h5>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Lead Assessor name:</label>
              <input
                type="text"
                name="leadAssessorName"
                value={formData.leadAssessorName}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Assessor phone number:</label>
              <input
                type="tel"
                name="assessorPhone"
                value={formData.assessorPhone}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Assessor email address:</label>
              <input
                type="email"
                name="assessorEmail"
                value={formData.assessorEmail}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Assessor certificate number:
              </label>
              <input
                type="text"
                name="assessorCertificate"
                value={formData.assessorCertificate}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>Additional Assessors</h5>
            <p className={styles.note}>
              Identify all Associate QSAs involved in the assessment. If there
              were none, mark as Not Applicable. (Add rows as needed)
            </p>

            <div className={styles.inputGroup}>
              <label className={styles.label}>Associate QSA name:</label>
              <input
                type="text"
                name="associateQsaName"
                value={formData.associateQsaName}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Associate QSA (mentor name):
              </label>
              <input
                type="text"
                name="associateQsaMentor"
                value={formData.associateQsaMentor}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Assessor certificate number:
              </label>
              <input
                type="text"
                name="associateQsaCertificate"
                value={formData.associateQsaCertificate}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>
              Qualified Security Assessor (QSA) Company
            </h5>

            <div className={styles.inputGroup}>
              <label className={styles.label}>QA reviewer phone number:</label>
              <input
                type="tel"
                name="qaReviewerPhone"
                value={formData.qaReviewerPhone}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>QA reviewer email address:</label>
              <input
                type="email"
                name="qaReviewerEmail"
                value={formData.qaReviewerEmail}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>

            <div className={styles.inputGroup}>
              <label className={styles.label}>
                QA reviewer's PCI credentials or certificate number:
              </label>
              <input
                type="text"
                name="qaReviewerCredentials"
                value={formData.qaReviewerCredentials}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
          </div>

          <h4 className={styles.subsectionTitle}>
            1.2 Date and Timeframe of Assessment
          </h4>
          <div className={styles.fieldGroup}>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Date of Report:
                <p className={styles.note}>
                  Note: The “Date of Report” indicates the completion date of
                  the ROC, and therefore must be no earlier than the date on
                  which the QSA Company and assessed entity agree on the final
                  version of the ROC.{" "}
                </p>
              </label>
              <input
                type="string"
                name="dateOfReport"
                value={formData.dateOfReport}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Date assessment began:
                <p className={styles.note}>
                  Note: This is the first date that evidence was gathered, or
                  observations were made.{" "}
                </p>
              </label>
              <input
                type="string"
                name="dateOfReport"
                value={formData.dateOfReport}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Date of Report:
                <p className={styles.note}>
                  Note: This is the last date that evidence was gathered, or
                  observations were made.{" "}
                </p>
              </label>
              <input
                type="string"
                name="dateOfReport"
                value={formData.dateOfReport}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.label}>
                Identify the date(s) spent onsite at the assessed entity.
              </label>
              <input
                type="string"
                name="dateOfReport"
                value={formData.dateOfReport}
                onChange={handleInputChange}
                className={styles.input}
              />
            </div>
          </div>
          <h4 className={styles.subsectionTitle}>
            1.3 Remote Assessment Activities
          </h4>
          <p className={styles.note}>
            Refer to the PCI SSC Remote Assessment Guidelines and Procedures on
            the PCI SSC website for more information.{" "}
          </p>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              To what extent were remote testing methods used for this
              assessment?
            </label>
            <div className={styles.checkboxContainer}>
              <input
                type="checkbox"
                name="TestingPerformedOnsite"
                checked={formData.TestingPerformedOnsite}
                onChange={handleInputChange}
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>
                All testing was performed onsite
              </span>
              <input
                type="checkbox"
                name="CombinationOnsiteRemote"
                checked={formData.CombinationOnsiteRemote}
                onChange={handleInputChange}
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>
                A combination of onsite and remote testing methods was used
              </span>
              <input
                type="checkbox"
                name="TestingPerformedRemotely"
                checked={formData.TestingPerformedRemotely}
                onChange={handleInputChange}
                className={styles.input}
              />{" "}
              <span className={styles.checkboxLabel}>
                All testing was performed remotely
              </span>
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              If remote testing was used for any part of the assessment, briefly
              describe why onsite testing was not feasible or practical.
            </label>
            <input
              type="string"
              name="IfRemoteWhy"
              value={formData.IfRemoteWhy}
              onChange={handleInputChange}
              className={styles.input}
            />
          </div>

          <h4 className={styles.subsectionTitle}>
            1.4 Additional Services Provided by QSA Company
          </h4>
          <p className={styles.note}>
            The PCI SSC Qualification Requirements for Qualified Security
            Assessors (QSA) includes content on “Independence,” which specifies
            requirements for assessor disclosure of services and/or offerings
            that could reasonably be viewed to affect the independence of
            assessment. Complete the section below after reviewing the relevant
            portions of the Qualification Requirements to ensure responses are
            consistent with documented obligations
          </p>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Indicate whether the QSA Company provided any consultation on the
              development or implementation of controls used for the Customized
              Approach.
              <p className={styles.note}>
                Note: This does not apply to the assessment of the Customized
                Approach.
              </p>
            </label>
            <div className={styles.checkboxContainer}>
              <input
                type="checkbox"
                name="QSAConsultationOnControls_Yes"
                checked={formData.QSAConsultationOnControls_Yes}
                onChange={handleInputChange}
                className={styles.input}
              />
              <span className={styles.checkboxLabel}>Yes</span>
              <input
                type="checkbox"
                name="QSAConsultationOnControls_No"
                checked={formData.QSAConsultationOnControls_No}
                onChange={handleInputChange}
                className={styles.input}
              />
              <span className={styles.checkboxLabel}>No</span>
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              If “Yes,” describe the nature of the consultation.
            </label>
            <input
              type="string"
              name="QSAConsultationNature_Description"
              value={formData.QSAConsultationNature_Description}
              onChange={handleInputChange}
              className={styles.input}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Disclose all products or services provided to the assessed entity
              by the QSA Company that are not listed above and that were
              reviewed during this assessment or could reasonably be viewed to
              affect independence of assessment.
            </label>
            <input
              type="string"
              name="Additional_Services_Reviewed"
              value={formData.Additional_Services_Reviewed}
              onChange={handleInputChange}
              className={styles.input}
            />
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Describe efforts made to ensure no conflict of interest resulted
              from the above-mentioned products and services provided by the QSA
              Company.
            </label>
            <input
              type="string"
              name="Conflict_Mitigation_Efforts"
              value={formData.Conflict_Mitigation_Efforts}
              onChange={handleInputChange}
              className={styles.input}
            />
          </div>

          <h4 className={styles.subsectionTitle}>1.5 Use of Subcontractors</h4>

          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Indicate whether any assessment activities were subcontracted to
              another Assessor Company.
              <p className={styles.note}>
                Note: The use of subcontractors must conform with the
                requirements defined in the Qualification Requirements for
                Qualified Security Assessors (QSA) and Qualified Security
                Assessor Program Guide.
              </p>
            </label>
            <div className={styles.checkboxContainer}>
              <input
                type="checkbox"
                name="Subcontracted_Yes"
                checked={formData.Subcontracted_Yes}
                onChange={handleInputChange}
                className={styles.input}
              />
              <span className={styles.checkboxLabel}>Yes</span>
              <input
                type="checkbox"
                name="Subcontracted_No"
                checked={formData.Subcontracted_No}
                onChange={handleInputChange}
                className={styles.input}
              />
              <span className={styles.checkboxLabel}>No</span>
            </div>
          </div>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              If “Yes,” describe the nature of the consultation.
            </label>
            <input
              type="string"
              name="Subcontracted_Desc"
              value={formData.Subcontracted_Desc}
              onChange={handleInputChange}
              className={styles.input}
            />
          </div>

          <h4 className={styles.subsectionTitle}>1.6 Additional Information</h4>
          <div className={styles.inputGroup}>
            <label className={styles.label}>
              Identify the number of consecutive years (including the current
              year) the QSA Company has issued ROCs for this entity.
            </label>
            <input
              type="string"
              name="Consecutive_Roc_Years"
              value={formData.Consecutive_Roc_Years}
              onChange={handleInputChange}
              className={styles.input}
            />
          </div>
          <h4 className={styles.subsectionTitle}>1.7 Overall Assessment Result</h4>
            <p className={styles.note}>
              {" "}
              Indicate below whether a full or partial assessment was completed.
              Select only one.
            </p>
          <div className={styles.inputGroup}>
            <input
              type="checkbox"
              name="FullAssessment_True"
              checked={formData.FullAssessment_True}
              onChange={handleInputChange}
              className={styles.input}
            />
            <label className={styles.checklabel}>
              <b>Full Assessment: </b> All requirements have been assessed and
              therefore no requirements were marked as Not Tested.
            </label>
          </div>
          <div className={styles.inputGroup}>
            <input
              type="checkbox"
              name="PartialAssessment_True"
              checked={formData.PartialAssessment_True}
              onChange={handleInputChange}
              className={styles.input}
            />
            <label className={styles.checklabel}>
              <b>Partial Assessment: </b> One or more requirements have not been
              assessed and were therefore marked as Not Tested. Any requirement
              not assessed is noted as Not Tested in section 1.8.1 below.
            </label>
          </div>

          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>Overall Assessment Result (Select only One)</h5>

            <div className={styles.inputGroup}>
              <input
                type="checkbox"
                name="Compliant"
                checked={formData.Compliant}
                onChange={handleInputChange}
                className={styles.input}
              />
              <label className={styles.checklabel}><b>Compliant: </b>All sections of the PCI DSS ROC are complete, and all assessed requirements are marked as being either In Place or Not Applicable, resulting in an overall COMPLIANT rating; thereby the assessed entity has demonstrated compliance with all PCI DSS requirements except those noted as Not Tested above.</label>
            </div>
            <div className={styles.inputGroup}>
              <input
                type="checkbox"
                name="Non_Compliant"
                checked={formData.Non_Compliant}
                onChange={handleInputChange}
                className={styles.input}
              />
              <label className={styles.checklabel}><b>Non-Compliant: </b>Not all sections of the PCI DSS ROC are complete, or one or more requirements are marked as Not in Place, resulting in an overall NON-COMPLIANT rating; thereby the assessed entity has not demonstrated compliance with PCI DSS requirements.</label>
            </div>
            <div className={styles.inputGroup}>
              <input
                type="checkbox"
                name="Legal_Exception_Compliant"
                checked={formData.Legal_Exception_Compliant}
                onChange={handleInputChange}
                className={styles.input}
              />
              <label className={styles.checklabel}><b>Compliant but with Legal Exception: </b>One or more assessed requirements in the ROC are marked as Not in Place due to a legal restriction that prevents the requirement from being met and all other assessed requirements are marked as being either In Place or Not Applicable, resulting in an overall COMPLIANT BUT WITH LEGAL EXCEPTION rating, thereby the assessed </label>
            </div>

          </div>

         {/* Assessment Finding Section */}
         <h4 className={styles.subsectionTitle}>1.8	Summary of Assessment</h4>
         <h4 className={styles.subsectionTitle}>1.8.1	Summary of Assessment Findings and Methods</h4>
         <p className={styles.note}>
           Indicate all the findings and assessment methods within each PCI DSS principal requirement. Select all that apply. For example, In Place and Not Applicable must both be selected for Requirement 1 if there is at least one sub-requirement marked In Place and one sub-requirement marked Not Applicable. The columns for Compensating Controls and Customized Approach must be selected if there is at least one sub-requirement within the principal requirement that utilizes the respective method. For example, Compensating Control and Customized Approach must both be checked if at least one sub-requirement utilizes Compensating Controls and at least one sub requirement utilizes a Customized Approach. If neither Compensating Controls nor Customized Approach are used, then leave both blank. 
         </p>
          <div className={styles.fieldGroup}>
            <h5 className={styles.groupTitle}>Assessment Finding</h5>
            <p className={styles.note}>
              Select all options that apply.
            </p>
            
            <div className={styles.tableContainer}>
              <table className={styles.assessmentTable}>
                <thead>
                  <tr>
                    <th className={styles.tableHeader}>PCI DSS Requirement</th>
                    <th className={styles.tableHeader}>In Place</th>
                    <th className={styles.tableHeader}>Not Applicable</th>
                    <th className={styles.tableHeader}>Not Tested</th>
                    <th className={styles.tableHeader}>Not in Place</th>
                    <th className={styles.tableHeader}>Compensating Control</th>
                    <th className={styles.tableHeader}>Customized Approach</th>
                  </tr>
                </thead>
                <tbody>
                  {['Requirement 1', 'Requirement 2', 'Requirement 3', 'Requirement 4', 'Requirement 5', 'Requirement 6', 'Requirement 7', 'Requirement 8', 'Requirement 9', 'Requirement 10', 'Requirement 11', 'Requirement 12', 'Appendix 1', 'Appendix 2', 'Appendix 3'].map((req) => (
                    <tr key={req}>
                      <td className={styles.tableCell}>{req}:</td>
                      <td className={styles.tableCell}>
                        <input
                          type="checkbox"
                          name={`r${req}_inPlace`}
                          className={styles.checkbox}
                          placeholder={`[${req}_InPlace_Yes]`}
                        />
                      </td>
                      <td className={styles.tableCell}>
                        <input
                          type="checkbox"
                          name={`r${req}_notApplicable`}
                          className={styles.checkbox}
                          placeholder={`[${req}_NA_Yes]`}
                        />
                      </td>
                      <td className={styles.tableCell}>
                        <input
                          type="checkbox"
                          name={`r${req}_notTested`}
                          className={styles.checkbox}
                          placeholder={`[${req}_NotTested_Yes]`}
                        />
                      </td>
                      <td className={styles.tableCell}>
                        <input
                          type="checkbox"
                          name={`r${req}_notInPlace`}
                          className={styles.checkbox}
                          placeholder={`[${req}_NotInPlace_Yes]`}
                        />
                      </td>
                      <td className={styles.tableCell}>
                        <input
                          type="checkbox"
                          name={`r${req}_compensating`}
                          className={styles.checkbox}
                          placeholder={`[${req}_Compensating_Yes]`}
                        />
                      </td>
                      <td className={styles.tableCell}>
                        <input
                          type="checkbox"
                          name={`r${req}_customized`}
                          className={styles.checkbox}
                          placeholder={`[${req}_Customized_Yes]`}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <p className={styles.note}>
              In the sections below identify the sub-requirements with the following results and assessment methods. If there are none, enter "Not Applicable."<br/>
              <strong>Note:</strong> Natural grouping of requirements is allowed (for example, Req. 3, 1.1, 1.1.1, 1.1.2, or 1.2.1 through 1.2.3, etc.) to reduce the number of individual requirements listed.
            </p>
            
            <div className={styles.tableContainer}>
              <table className={styles.assessmentTable}>
                <thead>
                  <tr>
                    <th className={styles.tableHeader}>Not Applicable</th>
                    <th className={styles.tableHeader}>Not Tested</th>
                    <th className={styles.tableHeader}>Not in Place Due to a Legal Restriction</th>
                    <th className={styles.tableHeader}>Not in Place Not Due to a Legal Restriction</th>
                    <th className={styles.tableHeader}>Compensating Control</th>
                    <th className={styles.tableHeader}>Customized Approach</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className={styles.tableCell}>
                      <input
                        type="text"
                        name="subReq_notApplicable"
                        className={styles.input}
                      />
                    </td>
                    <td className={styles.tableCell}>
                      <input
                        type="text"
                        name="subReq_notTested"
                        className={styles.input}
                      />
                    </td>
                    <td className={styles.tableCell}>
                      <input
                        type="text"
                        name="subReq_legal"
                        className={styles.input}
                      />
                    </td>
                    <td className={styles.tableCell}>
                      <input
                        type="text"
                        name="subReq_notLegal"
                        className={styles.input}
                      />
                    </td>
                    <td className={styles.tableCell}>
                      <input
                        type="text"
                        name="subReq_compensating"
                        className={styles.input}
                      />
                    </td>
                    <td className={styles.tableCell}>
                      <input
                        type="text"
                        name="subReq_customized"
                        className={styles.input}
                      />
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

        </div>
        <div className={styles.submitContainer}>
          <button type="submit" className={styles.submitButton}>
            Save Contact Information
          </button>
        </div>
      </form>
    </div>
  );
};

export default ContactInfo;
