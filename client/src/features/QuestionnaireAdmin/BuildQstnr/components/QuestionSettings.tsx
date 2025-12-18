import reqConfig from "../../../AuditProjectFlow/phases/Assessment/configFiles/reqConfig";
import { useDispatch } from "react-redux";
import {
  setReq,
  setSubReq,
  setSubControl,
  clearRequirements,
  clearRequirementsOnly,
  setDisableReq,
  setEvidenceReference,
  setTestingProcedure,
  openUploadModal,
} from "../../../../redux/qstnrQuestion";
import store, { RootState, useAppSelector } from "../../../../redux/store";
import { useQuestionSettings } from "./useQuestionSettings";
import React, { useEffect } from "react";
import styles from "./QuestionSettings.module.css";
import { Settings } from "lucide-react";
import { Box, Divider, FormControl, Typography } from "@mui/material";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import BranchingSection from "./BranchingSection";

const QuestionSettings = () => {
  const {
    selectedQuestion,
    handleAlwaysGoToChange,
    questionList,
    isLogicOpen,
    setIsLogicOpen,
    phase,
    questionType,
    selectedRequirement,
    selectedSubRequirement,
    selectedControl,
    selectedSectionRef,
    selectedTestingProc,
    availableSubRequirements,
    availableControls,
    availableTestingProcedures,
    availableEvidenceReferences,
    handleRequirementChange,
    handleSubRequirementChange,
    handleControlChange,
    handleTestingProcedureChange,
    handleEvidenceReferenceChange,
    setSelectedRequirement,
    setSelectedSubRequirement,
    setSelectedControl,
    setSelectedSectionRef,
    setSelectedTestingProc,
    setAvailableSubRequirements,
    setAvailableControls,
    setAvailableTestingProcedures,
    setAvailableEvidenceReferences,
  } = useQuestionSettings();

  const dispatch = useDispatch();
  const {
    selectedReq,
    selectedSubReq,
    selectedSubControl,
    selectedEvidenceReference,
    selectedTestingProcedure,
  } = useAppSelector((state: RootState) => state.qstnrQuestion);

  useEffect(() => {
    dispatch(setDisableReq(false));
    setSelectedRequirement("");
    setSelectedSubRequirement("");
    setSelectedControl("");
    setSelectedSectionRef("");
    setSelectedTestingProc("");
    dispatch(clearRequirements());
  }, []);

  useEffect(() => {
    if (selectedQuestion) {
      const reqValue = selectedQuestion.requirements || "";
      const subReqValue = selectedQuestion.subRequirements || "";
      const controlValue = selectedQuestion.subControl || "";
      const sectionRefValue = selectedQuestion.evidenceReference || "";
      const testingProcValue = selectedQuestion.testingProcedure || "";

      setSelectedRequirement(reqValue);
      setSelectedSubRequirement(subReqValue);
      setSelectedControl(controlValue);
      setSelectedSectionRef(sectionRefValue);
      setSelectedTestingProc(testingProcValue);

      dispatch(setReq(reqValue));
      dispatch(setSubReq(subReqValue));
      dispatch(setSubControl(controlValue));

      if (sectionRefValue) dispatch(setEvidenceReference(sectionRefValue));
      if (testingProcValue) dispatch(setTestingProcedure(testingProcValue));
    } else {
      setSelectedRequirement("");
      setSelectedSubRequirement("");
      setSelectedControl("");
      setSelectedSectionRef("");
      setSelectedTestingProc("");
      dispatch(clearRequirementsOnly());
    }
  }, [selectedQuestion, dispatch]);

  useEffect(() => {
    setSelectedRequirement(selectedReq || "");
    setSelectedSubRequirement(selectedSubReq || "");
    setSelectedControl(selectedSubControl || "");
    setSelectedSectionRef(selectedEvidenceReference || "");
    setSelectedTestingProc(selectedTestingProcedure || "");
  }, [
    selectedReq,
    selectedSubReq,
    selectedSubControl,
    selectedEvidenceReference,
    selectedTestingProcedure,
  ]);

  useEffect(() => {
    if (selectedRequirement) {
      const requirement = reqConfig.find(
        (req) => req.reqName === selectedRequirement
      );
      if (requirement) {
        setAvailableSubRequirements(requirement.subReq);
        if (
          !requirement.subReq.some(
            (sub) => sub.title === selectedSubRequirement
          )
        ) {
          setSelectedSubRequirement("");
          setSelectedControl("");
          setSelectedTestingProc("");
          setSelectedSectionRef("");
          dispatch(setSubReq(""));
          dispatch(setSubControl(""));
          dispatch(setTestingProcedure(""));
          dispatch(setEvidenceReference(""));
          setAvailableControls([]);
          setAvailableTestingProcedures([]);
          setAvailableEvidenceReferences([]);
        } else {
          const subReq = requirement.subReq.find(
            (sub) => sub.title === selectedSubRequirement
          );
          if (subReq) {
            setAvailableControls(subReq.controls);
          }
        }
      }
    } else {
      setAvailableSubRequirements([]);
      setSelectedSubRequirement("");
      setSelectedControl("");
      setSelectedTestingProc("");
      setSelectedSectionRef("");
      dispatch(setSubReq(""));
      dispatch(setSubControl(""));
      dispatch(setTestingProcedure(""));
      dispatch(setEvidenceReference(""));
      setAvailableControls([]);
      setAvailableTestingProcedures([]);
      setAvailableEvidenceReferences([]);
    }
  }, [selectedRequirement, selectedSubRequirement, dispatch]);

  useEffect(() => {
    if (selectedRequirement && selectedSubRequirement) {
      const requirement = reqConfig.find(
        (req) => req.reqName === selectedRequirement
      );
      if (requirement) {
        const subReq = requirement.subReq.find(
          (sub) => sub.title === selectedSubRequirement
        );
        if (subReq) {
          setAvailableControls(subReq.controls);
          if (
            !subReq.controls.some(
              (control) => control.title === selectedControl
            )
          ) {
            setSelectedControl("");
            setSelectedTestingProc("");
            setSelectedSectionRef("");
            dispatch(setSubControl(""));
            dispatch(setTestingProcedure(""));
            dispatch(setEvidenceReference(""));
            setAvailableTestingProcedures([]);
            setAvailableEvidenceReferences([]);
          }
        }
      }
    } else {
      setAvailableControls([]);
      setSelectedControl("");
      setSelectedTestingProc("");
      setSelectedSectionRef("");
      dispatch(setSubControl(""));
      dispatch(setTestingProcedure(""));
      dispatch(setEvidenceReference(""));
      setAvailableTestingProcedures([]);
      setAvailableEvidenceReferences([]);
    }
  }, [selectedRequirement, selectedSubRequirement, selectedControl, dispatch]);

  useEffect(() => {
    if (selectedRequirement && selectedSubRequirement && selectedControl) {
      const requirement = reqConfig.find(
        (req) => req.reqName === selectedRequirement
      );
      if (requirement) {
        const subReq = requirement.subReq.find(
          (sub) => sub.title === selectedSubRequirement
        );
        if (subReq) {
          const control = subReq.controls.find(
            (ctrl) => ctrl.title === selectedControl
          );
          if (control) {
            if ("testingProcedure" in control && control.testingProcedure) {
              setAvailableTestingProcedures(control.testingProcedure);
            } else {
              setAvailableTestingProcedures([]);
            }

            if ("evidenceReference" in control && control.evidenceReference) {
              const cleanedEvidenceRefs = control.evidenceReference
                .map((ref) => ref.replace(/,$/, "").trim())
                .filter((ref) => ref.length > 0);
              setAvailableEvidenceReferences(cleanedEvidenceRefs);
            } else {
              setAvailableEvidenceReferences([]);
            }
          }
        }
      }
    } else {
      setAvailableTestingProcedures([]);
      setAvailableEvidenceReferences([]);
    }
  }, [selectedRequirement, selectedSubRequirement, selectedControl]);

  return (
    <>
      <div className={styles.container}>
        <Box className={styles.section}>
          <Typography variant="h2" className={styles.header}>
            <Settings size={16} />
            Question Settings
          </Typography>
          <Divider className={styles.divider} />
          <div className={styles.addMediaContainer}>
            <a
              className={styles.addButton}
              onClick={() => dispatch(openUploadModal())}
            >
              + Add an Image or Video
            </a>
          </div>
          {phase === "Assessment" && (
            <React.Fragment>
              <Divider className={styles.divider} />
              <Typography variant="h4" className={styles.sectionTitle}>
                PCI DSS Requirements<span className={styles.required}>*</span>
              </Typography>
              <div className={styles.reqContainer}>
                <FormControl className={styles.formControl}>
                  <SelectDropdown
                    title="Requirement"
                    placeholder="Select Requirement"
                    disabled={
                      !selectedQuestion &&
                      !store.getState().qstnrQuestion.disableReq
                    }
                    value={selectedRequirement}
                    onChange={handleRequirementChange}
                    options={reqConfig.map((req) => ({
                      label: req.reqName,
                      value: req.reqName,
                    }))}
                  />
                </FormControl>
              </div>
              <div className={styles.reqContainer}>
                <FormControl className={styles.formControl}>
                  <SelectDropdown
                    title="Sub-Requirement"
                    placeholder="Select Sub-Requirement"
                    disabled={!selectedRequirement}
                    value={selectedSubRequirement}
                    onChange={handleSubRequirementChange}
                    options={availableSubRequirements.map((subReq) => ({
                      label: subReq.title,
                      value: subReq.title,
                    }))}
                  />
                </FormControl>
              </div>
              <div className={styles.reqContainer}>
                <FormControl className={styles.formControl}>
                  <SelectDropdown
                    title="Control"
                    placeholder="Select Control"
                    disabled={!selectedSubRequirement}
                    value={selectedControl}
                    onChange={handleControlChange}
                    options={availableControls.map((control) => ({
                      label: control.title,
                      value: control.title,
                    }))}
                  />
                </FormControl>
              </div>
              {(selectedQuestion && selectedQuestion.type === "file_type") ||
              (questionType === "file_type" && !selectedQuestion) ? (
                <>
                  <div className={styles.reqContainer}>
                    <FormControl className={styles.formControl}>
                      <SelectDropdown
                        title="Testing Procedure"
                        placeholder="Select Testing Procedure"
                        disabled={!selectedControl}
                        value={selectedTestingProc}
                        onChange={handleTestingProcedureChange}
                        options={availableTestingProcedures.map((proc) => ({
                          label: proc,
                          value: proc,
                        }))}
                      />
                    </FormControl>
                  </div>
                  <div className={styles.reqContainer}>
                    <FormControl className={styles.formControlWithMargin}>
                      <SelectDropdown
                        title="Evidence Reference"
                        placeholder="Select Evidence Reference"
                        disabled={!selectedControl}
                        value={selectedSectionRef}
                        onChange={handleEvidenceReferenceChange}
                        options={availableEvidenceReferences.map((ref) => ({
                          label: ref,
                          value: ref,
                        }))}
                      />
                    </FormControl>
                  </div>
                </>
              ) : null}
            </React.Fragment>
          )}
        </Box>
        <Divider className={styles.divider} />
        <Box>
          <div className={styles.logicHeader}>
            <Typography variant="h3" className={styles.header}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
              >
                <path
                  d="M8 10C6.89543 10 6 10.8954 6 12C6 13.1046 6.89543 14 8 14C9.10457 14 10 13.1046 10 12C10 10.8954 9.10457 10 8 10ZM8 10V8M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6ZM4 6V7.33333C4 7.73333 4.26667 8 4.66667 8H11.3333C11.7333 8 12 7.73333 12 7.33333V6M12 6C13.1046 6 14 5.10457 14 4C14 2.89543 13.1046 2 12 2C10.8954 2 10 2.89543 10 4C10 5.10457 10.8954 6 12 6Z"
                  stroke="black"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Logic
            </Typography>
            <div>
              {selectedQuestion?.type &&
                ["single_choice", "multiple_choice"].includes(
                  selectedQuestion?.type
                ) && (
                  <a
                    onClick={() => setIsLogicOpen(true)}
                    className={styles.viewRulesButton}
                  >
                    + Add Rule
                  </a>
                )}
            </div>
          </div>
          <Divider className={styles.divider} />
          {selectedQuestion && (
            <Box>
              <Box className={styles.selectContainer}>
                {!["single_choice", "multiple_choice"].includes(
                  selectedQuestion.type
                ) && (
                  <div className={styles.noLogicText}>
                    <p>Selected answer(s) will move to the next question.</p>
                    <SelectDropdown
                      placeholder="No question selected"
                      className={styles.select}
                      value={selectedQuestion?.alwaysGoTo || ""}
                      onChange={(option) => handleAlwaysGoToChange(option)}
                      options={questionList.map((question) => ({
                        label: question.text,
                        value: question._id || "",
                      }))}
                    />
                  </div>
                )}
              </Box>
            </Box>
          )}
        </Box>
      </div>
      <BranchingSection
        isOpen={isLogicOpen}
        onClose={() => setIsLogicOpen(false)}
      />
    </>
  );
};

export default QuestionSettings;
