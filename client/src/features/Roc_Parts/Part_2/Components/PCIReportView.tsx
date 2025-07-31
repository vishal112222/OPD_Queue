// components/PCIDSSComplianceReport/PCIReportView.tsx
import React from "react";
import { MergedControl, MergedPCIDSSData } from "../types";
import { usePCIFormData } from "../hooks/usePCIFormData";
import styles from "../styles/pciReport.module.css";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { Alert, Snackbar } from "@mui/material";

interface Props {
  data: MergedPCIDSSData;
  expandedControls: MergedControl;
}

const PCIReportView: React.FC<Props> = ({ data, expandedControls }) => {
  const {
    formData,
    updateFormData,
    updateOrCreateAssessorResponse,
    handleSubmit,
    snackbar,
    closeSnackbar,
    hasChanges
  } = usePCIFormData(data);

  return (
    <div className={styles.wrapper}>
      {data.requirements.map((requirement) => (
        <div key={requirement.reqId}>
          {requirement.subReq.map((subReq) => (
            <div key={subReq.subReqId}>
              {subReq.controls.map((control) => {
                const isEditable = control.title?.toUpperCase().startsWith("A");

                return (
                  <div key={control.id}>
                    <div className={styles.header}>
                      <h3>Requirement Description</h3>
                    </div>
                    <div className={styles.formHead}>
                      <h3 className={styles.subsectionTitle}>
                        <strong>{subReq.subReqId}:</strong> {subReq.subReqDesc}
                      </h3>
                      {isEditable && (
                        <PrimaryButton
                          children={"Save"}
                          onClick={handleSubmit}
                          disabled={!hasChanges}
                        />
                      )}
                    </div>

                    <div className={styles.header}>
                      <h3>PCI DSS Requirement</h3>
                    </div>
                    <div className={styles.subHeader}>
                      <div>
                        <span className={styles.bold}>{control.title}</span>{" "}
                        {control.desc?.split("\n").map((line, idx) => (
                          <React.Fragment key={idx}>
                            {line}
                            <br />
                          </React.Fragment>
                        ))}
                      </div>
                      <ul>
                        {control.requirements &&
                          control.requirements.map((req, i) => (
                            <li key={i}>{req}</li>
                          ))}
                      </ul>
                    </div>

                    <div className={styles.findingHeader}>
                      <h3>Assessment Findings (select one)</h3>
                      <span className={styles.methodLabel}>
                        Select If Below Method(s) Was Used
                      </span>
                    </div>
                    <table className={styles.findingTable}>
                      <thead>
                        <tr>
                          <th>In Place</th>
                          <th>Not Applicable</th>
                          <th>Not Tested</th>
                          <th>Not in Place</th>
                          <th>Compensating Control</th>
                          <th>Customized Approach</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {[
                            "In Place",
                            "Not Applicable",
                            "Not Tested",
                            "Not in Place",
                          ].map((status) => (
                            <td key={status}>
                              <input
                                type="radio"
                                name={`assessmentFinding-${control.title}`}
                                checked={
                                  formData[control.title]?.controlAssessmentFinding ===
                                  status
                                }
                                onChange={() =>
                                  isEditable &&
                                  updateFormData(
                                    control.title,
                                    "controlAssessmentFinding",
                                    status
                                  )
                                }
                              />
                            </td>
                          ))}
                          <td>
                            <input
                              type="checkbox"
                              checked={
                                formData[control.id]?.compensatingControl ||
                                false
                              }
                              onChange={(e) =>
                                isEditable &&
                                updateFormData(
                                  control.title,
                                  "compensatingControl",
                                  e.target.checked
                                )
                              }
                            />
                          </td>
                          <td>
                            <input
                              type="checkbox"
                              checked={
                                formData[control.id]?.customizedApproach ||
                                false
                              }
                              onChange={(e) =>
                                isEditable &&
                                updateFormData(
                                  control.title,
                                  "customizedApproach",
                                  e.target.checked
                                )
                              }
                            />
                          </td>
                        </tr>
                      </tbody>
                    </table>

                    <div className={styles.descSection}>
                      <p className={styles.descNote}>
                        {control.assessmentDesc}
                      </p>
                      <textarea
                        value={
                          formData[control.title]?.detailed_finding || ""
                        }
                        onChange={(e) =>
                          isEditable &&
                          updateFormData(
                            control.title,
                            "detailed_finding",
                            e.target.value
                          )
                        }
                        placeholder="Enter assessment finding description..."
                        rows={4}
                        className={styles.textarea}
                        disabled={!isEditable}
                      />
                    </div>

                    <span className={styles.expandToggle}>
                      Testing Procedures & Reporting Details
                    </span>

                    {expandedControls && (
                      <div className={styles.tableContainer}>
                        <table className={styles.testingTable}>
                          <thead>
                            <tr>
                              <th className={styles.headerProcedures}>
                                Testing Procedures
                              </th>
                              <th className={styles.headerInstructions}>
                                Reporting Instructions
                              </th>
                              <th className={styles.headerResponse}>
                                Assessor's Response
                              </th>
                            </tr>
                          </thead>
                          <tbody>
                            {control.testingProcedures &&
                              control.testingProcedures
                                .map((proc) => {
                                  return (
                                    proc.reportingInstructions?.map(
                                      (instr, instrIndex) => {
                                        // Find corresponding evidence based on evidenceReference and evidenceCategory
                                        const correspondingEvidence = formData[
                                          control.title
                                        ]?.evidences?.find(
                                          (evidence) =>
                                            evidence.evidenceCategory === instr.evidenceReference && instr.id === evidence.testingProcedure
                                        );

                                        return (
                                          <tr
                                            key={`${proc.id}-${instr.id}-${instrIndex}`}
                                          >
                                            {instrIndex === 0 && (
                                              <td
                                                className={styles.procedureCell}
                                                rowSpan={
                                                  proc.reportingInstructions
                                                    ?.length || 1
                                                }
                                              >
                                                <strong>{proc.id}</strong> -{" "}
                                                {proc.description}
                                              </td>
                                            )}

                                            <td
                                              className={styles.instructionCell}
                                            >
                                              <div>
                                                <p>{instr.description}</p>
                                                {instr.evidenceReference && (
                                                  <p>
                                                    Ref:{" "}
                                                    {instr.evidenceReference}
                                                  </p>
                                                )}
                                              </div>
                                            </td>

                                            <td className={styles.responseCell}>
                                              <div>
                                                <input
                                                  type="text"
                                                  value={
                                                    correspondingEvidence?.refName ||
                                                    ""
                                                  }
                                                  onChange={(e) =>
                                                    isEditable &&
                                                    updateOrCreateAssessorResponse(
                                                      control.title,
                                                      proc.id,
                                                      instrIndex,
                                                      "refName",
                                                      e.target.value
                                                    )
                                                  }
                                                  placeholder="Enter evidence reference..."
                                                  className={styles.textarea}
                                                  disabled={!isEditable}
                                                />
                                              </div>
                                            </td>
                                          </tr>
                                        );
                                      }
                                    ) || []
                                  );
                                })
                                .flat()}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      ))}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={closeSnackbar}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={closeSnackbar}
          severity={snackbar.type}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </div>
  );
};

export default PCIReportView;
