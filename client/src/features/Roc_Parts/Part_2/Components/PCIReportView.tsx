// components/PCIDSSComplianceReport/PCIReportView.tsx
import React from "react";
import { MergedControl, MergedPCIDSSData } from "../types";
import { usePCIFormData } from "../hooks/usePCIFormData";
import styles from "../styles/pciReport.module.css";
import PrimaryButton from "../../../../common/ui/PrimaryButton";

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
    hasChanges,
    snackbar,
    closeSnackbar,
  } = usePCIFormData(data);

  return (
    <div className={styles.wrapper}>
      {data.requirements.map((requirement) => (
        <div key={requirement.reqId}>
          {requirement.subReq.map((subReq) => (
            <div key={subReq.subReqId}>
              {subReq.controls.map((control) => (
                <div key={control.id} className={styles.card}>
                  {/* Requirement Header */}
                  <div className={styles.header}>
                    <h3>Requirement Description</h3>
                  </div>
                  <div className={styles.subHeader}>
                    <div className={styles.formHead}>
                      <p>
                        <strong>{subReq.subReqId}:</strong> {subReq.subReqDesc}
                      </p>
                      <PrimaryButton
                        children={"Submit Form Data"}
                        onClick={handleSubmit}
                        disabled={!hasChanges}
                      />
                    </div>
                  </div>

                  {/* PCI DSS Requirement */}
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

                  {/* Assessment Finding Section */}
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
                          "inPlace",
                          "notApplicable",
                          "notTested",
                          "notInPlace",
                        ].map((status) => (
                          <td key={status}>
                            <input
                              type="radio"
                              name={`assessmentFinding-${control.id}`}
                              checked={
                                formData[control.id]?.assessmentFinding ===
                                status
                              }
                              onChange={() =>
                                updateFormData(
                                  control.id,
                                  "assessmentFinding",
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
                              formData[control.id]?.compensatingControl || false
                            }
                            onChange={(e) =>
                              updateFormData(
                                control.id,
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
                              formData[control.id]?.customizedApproach || false
                            }
                            onChange={(e) =>
                              updateFormData(
                                control.id,
                                "customizedApproach",
                                e.target.checked
                              )
                            }
                          />
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  {/* Description */}
                  <div className={styles.descSection}>
                    <p className={styles.descNote}>{control.assessmentDesc}</p>
                    <textarea
                      value={formData[control.id]?.assessmentFindingDesc || ""}
                      onChange={(e) =>
                        updateFormData(
                          control.id,
                          "assessmentFindingDesc",
                          e.target.value
                        )
                      }
                      placeholder="Enter assessment finding description..."
                      rows={4}
                      className={styles.textarea}
                    />
                  </div>

                  <span className={styles.expandToggle}>
                    Testing Procedures & Reporting Details
                  </span>

                  {/* Expand Content */}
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
                              .map((proc, procIndex) => {
                                // Calculate the starting index for assessor responses for this procedure
                                const prevProceduresInstrCount =
                                  control.testingProcedures
                                    ?.slice(0, procIndex)
                                    .reduce(
                                      (sum, p) =>
                                        sum +
                                        (p.reportingInstructions?.length || 0),
                                      0
                                    );

                                return (
                                  proc.reportingInstructions?.map(
                                    (instr, instrIndex) => {
                                      // Calculate the global index for this reporting instruction
                                      const globalInstrIndex =
                                        prevProceduresInstrCount ||
                                        0 + instrIndex;

                                      // Try to find response by reportingInstructionId first, then by global index
                                      let correspondingResponse = formData[
                                        control.id
                                      ]?.assessorResponse?.find(
                                        (response) =>
                                          response.reportingInstructionId ===
                                          proc.id
                                      );

                                      // If multiple responses have same reportingInstructionId, use index to differentiate
                                      if (correspondingResponse) {
                                        const responsesWithSameId = formData[
                                          control.id
                                        ]?.assessorResponse?.filter(
                                          (response) =>
                                            response.reportingInstructionId ===
                                            proc.id
                                        );

                                        if (
                                          responsesWithSameId &&
                                          responsesWithSameId.length > 1
                                        ) {
                                          // Use the instruction index to pick the right response
                                          correspondingResponse =
                                            responsesWithSameId[instrIndex];
                                        }
                                      }

                                      // Fallback to global index if no reportingInstructionId match
                                      if (!correspondingResponse) {
                                        correspondingResponse =
                                          formData[control.id]
                                            ?.assessorResponse?.[
                                            globalInstrIndex
                                          ];
                                      }

                                      return (
                                        <tr
                                          key={`${proc.id}-${instr.id}-${instrIndex}`}
                                        >
                                          {/* Testing Procedure - only show in first row for this procedure */}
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

                                          {/* Reporting Instruction */}
                                          <td
                                            className={styles.instructionCell}
                                          >
                                            <div>
                                              <p>{instr.description}</p>
                                              {instr.sectionReference && (
                                                <p>
                                                  Ref: {instr.sectionReference}
                                                </p>
                                              )}
                                            </div>
                                          </td>

                                          {/* Assessor Response */}
                                          <td className={styles.responseCell}>
                                            <div>
                                              <div>
                                                <strong>Comment:</strong>
                                                <textarea
                                                  value={
                                                    correspondingResponse?.comment ||
                                                    ""
                                                  }
                                                  onChange={(e) => {
                                                    updateOrCreateAssessorResponse(
                                                      control.id,
                                                      proc.id,
                                                      instrIndex,
                                                      "comment",
                                                      e.target.value
                                                    );
                                                  }}
                                                  placeholder="Enter comment..."
                                                  rows={2}
                                                  className={styles.textarea}
                                                />
                                              </div>
                                              <div>
                                                <strong>Evidence No:</strong>
                                                <input
                                                  type="text"
                                                  value={
                                                    correspondingResponse?.evidenceNo ||
                                                    ""
                                                  }
                                                  onChange={(e) => {
                                                    updateOrCreateAssessorResponse(
                                                      control.id,
                                                      proc.id,
                                                      instrIndex,
                                                      "evidenceNo",
                                                      e.target.value
                                                    );
                                                  }}
                                                  placeholder="Enter evidence number..."
                                                  className={styles.textarea}
                                                />
                                              </div>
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
              ))}
            </div>
          ))}
        </div>
      ))}

      {/* Submit and Reset Buttons */}
      {/* <div className={styles.buttonControls}>
        
        <PrimaryButton
          children={"Reset Form Data"}
          type="button"
          onClick={resetForm}
          disabled={!hasChanges}
        />
      </div> */}

      {/* Snackbar */}
      {snackbar.open && (
        <div
          className={`${styles.snackbar} ${
            snackbar.type === "success"
              ? styles.success
              : snackbar.type === "error"
              ? styles.error
              : styles.info
          }`}
        >
          <span>{snackbar.message}</span>
          <button onClick={closeSnackbar} className={styles.closeButton}>
            ×
          </button>
        </div>
      )}
    </div>
  );
};

export default PCIReportView;
