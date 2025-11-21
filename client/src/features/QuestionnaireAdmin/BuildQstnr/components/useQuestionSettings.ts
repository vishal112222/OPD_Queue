import { useState, useEffect } from "react";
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
  setTestingProcedure
} from "../../../../redux/qstnrQuestion";
import { RootState, useAppSelector } from "../../../../redux/store";
import reqConfig from "../../../AuditProjectFlow/phases/Assessment/configFiles/reqConfig";
import useBuildQstnr from "../useBuildQstnr";

export const useQuestionSettings = () => {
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
    type: questionType 
  } = useAppSelector((state: RootState) => state.qstnrQuestion);
  
  const [selectedRequirement, setSelectedRequirement] = useState("");
  const [selectedSubRequirement, setSelectedSubRequirement] = useState("");
  const [selectedControl, setSelectedControl] = useState("");
  const [selectedSectionRef, setSelectedSectionRef] = useState<string>("");
  const [selectedTestingProc, setSelectedTestingProc] = useState<string>("");
  
  const [availableSubRequirements, setAvailableSubRequirements] = useState<{ id: number; title: string; controls: { title: string }[] }[]>([]);
  const [availableControls, setAvailableControls] = useState<{ title: string }[]>([]);
  const [availableTestingProcedures, setAvailableTestingProcedures] = useState<string[]>([]);
  const [availableEvidenceReferences, setAvailableEvidenceReferences] = useState<string[]>([]);
  
  // Initialize and clear values
  useEffect(() => {
    dispatch(setDisableReq(false));
    setSelectedRequirement("");
    setSelectedSubRequirement("");
    setSelectedControl("");
    setSelectedSectionRef("");
    setSelectedTestingProc("");
    dispatch(clearRequirements());
  }, []);
  
  // Sync between selected question and Redux state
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
      if (sectionRefValue) {
        dispatch(setEvidenceReference(sectionRefValue));
      }
      if (testingProcValue) {
        dispatch(setTestingProcedure(testingProcValue));
      }
    } else {
      setSelectedRequirement("");
      setSelectedSubRequirement("");
      setSelectedControl("");
      setSelectedSectionRef("");
      setSelectedTestingProc("");
      dispatch(clearRequirementsOnly());
    }
  }, [selectedQuestion, dispatch]);
  
  // Sync from Redux to local state
  useEffect(() => {
    setSelectedRequirement(selectedReq || "");
    setSelectedSubRequirement(selectedSubReq || "");
    setSelectedControl(selectedSubControl || "");
    setSelectedSectionRef(selectedEvidenceReference || "");
    setSelectedTestingProc(selectedTestingProcedure || "");
  }, [selectedReq, selectedSubReq, selectedSubControl, selectedEvidenceReference, selectedTestingProcedure]);
  
  // Update available sub-requirements when requirement changes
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
  
  // Update available controls when sub-requirement changes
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
  
  // Update available testing procedures and evidence references when control changes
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
            if ('testingProcedure' in control && control.testingProcedure) {
              setAvailableTestingProcedures(control.testingProcedure);
            } else {
              setAvailableTestingProcedures([]);
            }
            
            if ('evidenceReference' in control && control.evidenceReference) {
              const cleanedEvidenceRefs = control.evidenceReference
                .map(ref => ref.replace(/,$/, '').trim())
                .filter(ref => ref.length > 0);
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
  
  const handleRequirementChange = (event: { target: { value: string; }; }) => {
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
  
  const handleSubRequirementChange = (event: { target: { value: string; }; }) => {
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
  
  const handleControlChange = (event: { target: { value: string; }; }) => {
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
  
  const handleTestingProcedureChange = (event: { target: { value: string; }; }) => {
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
  
  const handleEvidenceReferenceChange = (event: { target: { value: string; }; }) => {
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
  
  return {
    selectedQuestion,
    handleAlwaysGoToChange,
    questionList,
    multipleSelection,
    isLogicOpen,
    setIsLogicOpen,
    handleMultipleSelectionChange,
    phase,
    questionType,
    selectedRequirement,
    selectedSubRequirement,
    selectedControl,
    selectedSectionRef,
    selectedTestingProc,
    setSelectedRequirement,
    setSelectedSubRequirement,
    setSelectedControl,
    setSelectedSectionRef,
    setSelectedTestingProc,
    availableSubRequirements,
    availableControls,
    availableTestingProcedures,
    availableEvidenceReferences,
    handleRequirementChange,
    handleSubRequirementChange,
    handleControlChange,
    handleTestingProcedureChange,
    handleEvidenceReferenceChange,
    setAvailableSubRequirements,
    setAvailableControls,
    setAvailableTestingProcedures,
    setAvailableEvidenceReferences
  };
};