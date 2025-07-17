import React from "react";
import styles from "../Part_1/styles/ContactInfo.module.css";

const AppendixE: React.FC = () => {
  return (
    <div className={styles.container}>
      <h3>Appendix E Customized Approach Template</h3>
      <p className={styles.info}>
        Use this template to document each instance where a customized control
        is used to meet a PCI DSS requirement. Note that each use of the
        Customized Approach must also be documented at the corresponding PCI DSS
        requirement in Part II, section 7 Findings and Observations.
      </p>
      <p>
        <strong>Requirement Number and Definition:</strong>
      </p>
      <div className={styles.tableContainer}>
        <table className={styles.assessmentTable}>
          <tbody>
            <tr>
              <td className={`${styles.note} ${styles.EtableCell}`}>
                Identify the customized control name / identifier for each
                control used to meet the Customized Approach Objective. (Note:
                use the Customized Control name from the assessed entity’s
                controls matrix)
              </td>
              <td className={styles.tabelCell}>
                <input type="string" className={styles.input} />
              </td>
            </tr>
            <tr>
              <td className={`${styles.note} ${styles.EtableCell}`}>
                Describe each control used to meet the Customized Approach
                Objective. (Note: Refer to the Payment Card Industry Data
                Security Standard (PCI DSS) Requirements and Testing Procedures
                for the Customized Approach Objective)
              </td>
              <td className={styles.tabelCell}>
                <input type="string" className={styles.input} />
              </td>
            </tr>
            <tr>
              <td className={`${styles.note} ${styles.EtableCell}`}>
                Describe how the control(s) meet the Customized Approach
                Objective.
              </td>
              <td className={styles.tabelCell}>
                <input type="string" className={styles.input} />
              </td>
            </tr>
            <tr>
              <td className={`${styles.note} ${styles.EtableCell}`}>
                Identify the Controls Matrix documentation reviewed that
                supports a customized approach for this requirement.
              </td>
              <td className={styles.tabelCell}>
                <input type="string" className={styles.input} />
              </td>
            </tr>
            <tr>
              <td className={`${styles.note} ${styles.EtableCell}`}>
                Identify the Targeted Risk Analysis documentation reviewed that
                supports the customized approach for this requirement.
              </td>
              <td className={styles.tabelCell}>
                <input type="string" className={styles.input} />
              </td>
            </tr>
            <tr>
              <td className={`${styles.note} ${styles.EtableCell}`}>
                Identify name(s) of the assessor(s) who attests that:
                <ul>
                  <li>
                    The entity completed the Controls Matrix including all
                    information specified in the Controls Matrix Template in PCI
                    DSS v4.x: Sample Templates to Support Customized Approach on
                    the PCI SSC website, and the results of the Controls Matrix
                    support the customized approach for this requirement.
                  </li>
                  <li>
                    The entity completed the Targeted Risk Analysis including
                    all information specified in the Targeted Risk Analysis
                    Template in PCI DSS v4.x: Sample Templates to Support
                    Customized Approach on the PCI SSC website, and that the
                    results of the Risk Analysis support use of the customized
                    approach for this requirement.
                  </li>
                </ul>
              </td>
              <td className={styles.tabelCell}>
                <input type="string" className={styles.input} />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.note}>
        <b>Describe</b> the testing procedures derived and performed by the
        assessor to validate that the implemented controls meet the Customized
        Approach <br />
        <b>Objective;</b> for example, whether the customized control(s) is
        sufficiently robust to provide at least an equivalent level of
        protection as provided by the defined approach.
        <br />
        <b>Note 1:</b> Technical reviews (for example, reviewing configuration
        settings, operating effectiveness, etc.) should be performed where
        possible and appropriate. <br />
        <b>Note 2:</b> Add additional rows for each assessor-derived testing
        procedure, as needed. Ensure that all rows to the right of the
        “Assessor-derived testing procedure” are copied for each
        assessor-derived testing procedure that is added.
        <br />
      </p>
      <div className={styles.tableContainer}>
        <table className={styles.assessmentTable}>
          <tbody>
            <tr>
              <td className={styles.EtableCell}>
                Enter assessor-derived testing procedure here:
              </td>
              <tr>
                <td className={styles.Enote}>
                  Identify what was tested (for example, individuals
                  interviewed, system components reviewed, processes observed,
                  etc.) Note: all items tested must be uniquely identified.
                </td>
                <td className={styles.tabelCell}>
                  <input type="string" className={styles.input} />
                </td>
              </tr>
              <tr>
                <td className={styles.Enote}>
                  Identify all evidence examined for this testing procedure.
                </td>
                <td className={styles.tabelCell}>
                  <input type="string" className={styles.input} />
                </td>
              </tr>
              <tr>
                <td className={styles.Enote}>
                  Describe the results of the testing performed by the assessor
                  for this testing procedure and how these results verify the
                  implemented controls meet the Customized Approach Objective.
                </td>
                <td className={styles.tabelCell}>
                  <input type="string" className={styles.input} />
                </td>
              </tr>
            </tr>
          </tbody>
        </table>
      </div>
      <p className={styles.note}>
        <b>Document</b> the testing procedures derived and performed by the
        assessor to validate the controls are maintained to ensure ongoing
        effectiveness; for example, how the entity monitors for control
        effectiveness and how control failures are detected, responded to, and
        the actions taken. <br />
        <b>Note 1:</b> Technical reviews (for example, reviewing configuration
        settings, operating effectiveness, etc.) should be performed where
        possible and appropriate.
        <br />
        <b>Note 2:</b> Add additional rows for each assessor-derived testing
        procedure, as needed. Ensure that all rows to the right of the
        “Assessor-derived testing procedure” are copied for each
        assessor-derived testing procedure that is added.
        <br />
      </p>
      <div className={styles.tableContainer}>
        <table className={styles.assessmentTable}>
          <tbody>
            <tr>
              <td className={styles.EtableCell}>
                Enter assessor-derived testing procedure here:
              </td>
              <tr>
                <td className={styles.Enote}>
                  Identify what was tested (for example, individuals
                  interviewed, system components reviewed, processes observed,
                  etc.) Note: all items tested must be uniquely identified.
                </td>
                <td className={styles.tabelCell}>
                  <input type="string" className={styles.input} />
                </td>
              </tr>
              <tr>
                <td className={styles.Enote}>
                  Identify all evidence examined for this testing procedure.
                </td>
                <td className={styles.tabelCell}>
                  <input type="string" className={styles.input} />
                </td>
              </tr>
              <tr>
                <td className={styles.Enote}>
                 Describe the results of the testing performed by the assessor for this testing procedure and how these results verify the implemented controls are maintained to ensure ongoing effectiveness.
                </td>
                <td className={styles.tabelCell}>
                  <input type="string" className={styles.input} />
                </td>
              </tr>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AppendixE;
