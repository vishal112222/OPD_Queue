import {
  Box,
  Typography,
  Switch,
  Button,
  FormControlLabel,
  Paper,
  Divider,
  Select,
  MenuItem,
  FormControl,
} from "@mui/material";
import { useState, useEffect } from "react";
import { CheckBox, Image, AutoFixHigh, ExpandMore } from "@mui/icons-material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BranchingSection from "./BranchingSection";
import useBuildQstnr from "../useBuildQstnr";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import reqConfig from "../../../AuditProjectFlow/phases/Assessment/configFiles/reqConfig";
import { useDispatch } from "react-redux";
import {
  setReq,
  setSubReq,
  setSubControl,
  updateQuestion,
  clearRequirements,
  clearRequirementsOnly,
  setDisableReq,
  setEvidenceReference,
  setTestingProcedure,
  openUploadModal,
} from "../../../../redux/qstnrQuestion";
import store, { RootState, useAppSelector } from "../../../../redux/store";
import React from "react";
import styles from "./QuestionSettings.module.css";

const QuestionSettings = () => {
  const {
    selectedQuestion,
    handleAlwaysGoToChange,
    questionList,
    multipleSelection,
    isLogicOpen,
    setIsLogicOpen,
    handleMultipleSelectionChange,
  } = useBuildQstnr();

  const dispatch = useDispatch();
  const { phase } = useAppSelector((state: RootState) => state.defineQstnr);
  const {
    selectedReq,
    selectedSubReq,
    selectedSubControl,
    selectedEvidenceReference,
    selectedTestingProcedure,
    type: questionType,
  } = useAppSelector((state: RootState) => state.qstnrQuestion);

  const [selectedRequirement, setSelectedRequirement] = useState("");
  const [selectedSubRequirement, setSelectedSubRequirement] = useState("");
  const [selectedControl, setSelectedControl] = useState("");
  const [selectedSectionRef, setSelectedSectionRef] = useState<string>("");
  const [selectedTestingProc, setSelectedTestingProc] = useState<string>("");

  const [availableSubRequirements, setAvailableSubRequirements] = useState<
    { id: number; title: string; controls: { title: string }[] }[]
  >([]);
  const [availableControls, setAvailableControls] = useState<{ title: string }[]>(
    []
  );
  const [availableTestingProcedures, setAvailableTestingProcedures] = useState<
    string[]
  >([]);
  const [availableEvidenceReferences, setAvailableEvidenceReferences] =
    useState<string[]>([]);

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
          !requirement.subReq.some((sub) => sub.title === selectedSubRequirement)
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

  
  const handleRequirementChange = (event: { target: { value: string } }) => {
    const value = event.target.value;
    setSelectedRequirement(value);
    dispatch(setReq(value));
    if (selectedQuestion && selectedQuestion._id) {
      dispatch(
        updateQuestion({
          _id: selectedQuestion._id,
          selectedReq: value,
        })
      );
    }
  };

  const handleSubRequirementChange = (event: { target: { value: string } }) => {
    const value = event.target.value;
    setSelectedSubRequirement(value);
    dispatch(setSubReq(value));
    if (selectedQuestion && selectedQuestion._id) {
      dispatch(
        updateQuestion({
          _id: selectedQuestion._id,
          selectedSubReq: value,
        })
      );
    }
  };

  const handleControlChange = (event: { target: { value: string } }) => {
    const value = event.target.value;
    setSelectedControl(value);
    dispatch(setSubControl(value));
    if (selectedQuestion && selectedQuestion._id) {
      dispatch(
        updateQuestion({
          _id: selectedQuestion._id,
          selectedSubControl: value,
        })
      );
    }
  };

  const handleTestingProcedureChange = (event: {
    target: { value: string };
  }) => {
    const value = event.target.value;
    setSelectedTestingProc(value);
    dispatch(setTestingProcedure(value));
    if (selectedQuestion && selectedQuestion._id) {
      dispatch(
        updateQuestion({
          _id: selectedQuestion._id,
          testingProcedure: value,
        })
      );
    }
  };

  const handleEvidenceReferenceChange = (event: {
    target: { value: string };
  }) => {
    const value = event.target.value;
    setSelectedSectionRef(value);
    dispatch(setEvidenceReference(value));
    if (selectedQuestion && selectedQuestion._id) {
      dispatch(
        updateQuestion({
          _id: selectedQuestion._id,
          evidenceReference: value,
        })
      );
    }
  };


  return (
    <>
      <Paper className={styles.paperContainer}>
        <Box className={styles.sectionBox}>
          <Typography variant="h2" className={styles.headingRow}>
            <CheckBox fontSize="small" />
            Question Settings
          </Typography>

          <Divider className={styles.divider} />

          <Button
            startIcon={<Image />}
            onClick={() => dispatch(openUploadModal())}
            className={styles.addMediaButton}
          >
            + Add an Image or Video
          </Button>

          {phase === "Assessment" && (
            <>
              <Divider />

              <Typography variant="h6" className={styles.requirementHeading}>
                PCI DSS Requirements
                <span className={styles.redStar}>*</span>
              </Typography>

              <FormControl fullWidth className={styles.fullWidthSelect}>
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

              <FormControl fullWidth className={styles.fullWidthSelect}>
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

              <FormControl fullWidth className={styles.fullWidthSelect}>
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

              {(selectedQuestion && selectedQuestion.type === "file_type") ||
              (questionType === "file_type" && !selectedQuestion) ? (
                <>
                  <FormControl fullWidth className={styles.fullWidthSelect}>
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

                  <FormControl fullWidth className={styles.fullWidthSelect}>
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
                </>
              ) : null}

              <Divider />

              <FormControlLabel
                control={
                  <Switch
                    checked={multipleSelection}
                    onChange={handleMultipleSelectionChange}
                    color="primary"
                  />
                }
                label="Allow Multiple Selection"
                labelPlacement="start"
                className={styles.switchLabel}
              />
            </>
          )}
        </Box>

        <Divider />

        <Box>
          <Typography variant="h3" className={styles.logicHeading}>
            <AutoFixHigh fontSize="small" />
            Logic
          </Typography>

          <Divider />

          {selectedQuestion && (
            <Box>
              <Box className={styles.rowFlex}>
                {!["single_choice", "multiple_choice"].includes(
                  selectedQuestion.type
                ) && (
                  <Select
                    onChange={(event) => handleAlwaysGoToChange(event)}
                    displayEmpty
                    IconComponent={ExpandMore}
                    className={styles.alwaysGoToSelect}
                    value={selectedQuestion?.alwaysGoTo || ""}
                  >
                    <MenuItem value="" disabled>
                      Always go to
                    </MenuItem>
                    {questionList.map((question) => (
                      <MenuItem key={question._id} value={question._id}>
                        {question.text}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              </Box>

              {["single_choice", "multiple_choice"].includes(
                selectedQuestion.type
              ) && (
                <Button
                  startIcon={<VisibilityIcon />}
                  onClick={() => setIsLogicOpen(true)}
                  className={styles.viewRulesButton}
                >
                  View Rules
                </Button>
              )}
            </Box>
          )}
        </Box>
      </Paper>

      <BranchingSection
        isOpen={isLogicOpen}
        onClose={() => setIsLogicOpen(false)}
      />
    </>
  );
};

export default QuestionSettings;
