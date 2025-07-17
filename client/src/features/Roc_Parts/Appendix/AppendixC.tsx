import React from "react";
import styles from "../Part_1/styles/ContactInfo.module.css";

const AppendixC: React.FC = () => {
  return (
    <div className={styles.container}>
      <form className={styles.form}>
        <h3>Appendix C Compensating Controls Worksheet</h3>
        <p className={styles.info}>
          Use this worksheet to document any instance where a compensating
          control is used to meet a PCI DSS defined requirement. Note that
          compensating controls must also be documented at the corresponding PCI
          DSS requirement in Part II, section 7 Findings and Observations.
        </p>
        <p className={styles.note}>
          <strong>Note:</strong> Only entities that have legitimate and
          documented technological or business constraints can consider the use
          of compensating controls to achieve compliance.
        </p>
        <p>
          <strong>Requirement Number and Definition</strong>
        </p>
        <div className={styles.tableContainer}>
          <table className={styles.assessmentTable}>
            <thead>
              <tr>
                <td className={styles.tableHeader}></td>
                <td className={styles.tableHeader}>Information Required</td>
                <td className={styles.tableHeader}>Explanation</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className={styles.EtableCell}>1. Constraints</td>
                <td className={styles.EtableCell}>
                  Document the legitimate technical or business constraints
                  precluding compliance with the original requirement.
                </td>
                <td className={styles.EtableCell}>
                   <input type="string" className={styles.input}/>
                </td>
              </tr>
              <tr>
                <td className={styles.EtableCell}>
                  2. Definition of Compensating Controls
                </td>
                <td className={styles.EtableCell}>
                  Define the compensating controls, explain how they address the
                  objectives of the original control and the increased risk, if
                  any.
                </td>
                <td className={styles.EtableCell}>
                   <input type="string" className={styles.input}/>
                </td>
              </tr>
              <tr>
                <td className={styles.EtableCell}>3. Objective</td>
                  <tr>
                    <td className={styles.tabledata}>
                    Define the objective of the original control (for example,
                    the Customized Approach Objective).
                    </td>
                  </tr>
                  <tr>
                    <td className={styles.tabledata}>
                    Identify the objective met by the compensating control
                    (note: this can be, but is not required to be, the stated
                    Customized Approach Objective for the PCI DSS requirement).
                    </td>
                  </tr>
                <td className={styles.EtableCell}>
                   <input type="string" className={styles.input}/>
                   <input type="string" className={styles.input}/>
                </td>
              </tr>
              <tr>
                <td className={styles.EtableCell}>4.	Identified Risk</td>
                <td className={styles.EtableCell}>
                  Identify any additional risk posed by the lack of the original control.
                </td>
                <td className={styles.EtableCell}>
                   <input type="string" className={styles.input}/>
                </td>
              </tr>
              <tr>
                <td className={styles.EtableCell}>5.	Validation of Compensating Controls</td>
                <td className={styles.EtableCell}>
                  Define how the compensating controls were validated and tested.
                </td>
                <td className={styles.EtableCell}>
                   <input type="string" className={styles.input}/>
                </td>
              </tr>
              <tr>
                <td className={styles.EtableCell}>6.	Maintenance</td>
                <td className={styles.EtableCell}>
                  Define process(es) and controls in place to maintain compensating controls.
                </td>
                <td className={styles.EtableCell}>
                   <input type="string" className={styles.input}/>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </form>
    </div>
  );
};

export default AppendixC;
