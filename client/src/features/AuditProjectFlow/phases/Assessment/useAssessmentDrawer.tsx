import { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { CustomizedEnumType, fetchControlAssessment, ModeEnumType, RocControlFindingDTO, submitControlAssessment } from "../../../../api/rocData";
import useAxios from "../../../../api/useAxios";
import { AppDispatch, RootState } from "../../../../redux/store";
import {
  setSelectedControlFinding,
  selectAssessmentId,
  selectControlFinding,
  selectSelectedControl,
} from "../../../../redux/assessmentSlice";

const useAssessmentDrawer = () => {
  const axiosInstance = useAxios();
  const dispatch = useDispatch<AppDispatch>();
  const selectedControl = useSelector(selectSelectedControl);
  const findingData = useSelector(selectControlFinding);
  const assessmentId = useSelector(selectAssessmentId);
  const selectedProject = useSelector((state: RootState) => state.projectView.selectedProject);
  const [expanded, setExpanded] = useState<string | false>("panel1");
  const [controlFinding, setControlFinding] = useState("");
  const [detailedFinding, setDetailedFinding] = useState("");
  const [validationCustomized, setValidationCustomized] = useState("");
  const [customisedApproach, setCustomisedApproach] = useState("");
  const [validationDefined, setValidationDefined] = useState("");
  const [defineApproach, setDefineApproach] = useState("");
  const [assessmentMode, setAssessmentMode] = useState("");
  const [compensationText, setCompensationText] = useState("");

  useEffect(() => {
    fetchControlFinding();
  }, [selectedControl]);

  const fetchControlFinding = useCallback(async () => {
    if (!selectedControl?.title || !assessmentId) return;
  
    try {
      const response = await fetchControlAssessment(
        axiosInstance,
        selectedControl.title,
        assessmentId
      );
      const res = response.data;
  
      if (!res.message) {
        dispatch(setSelectedControlFinding(res));
      } else {
        console.warn("Unexpected response format:", res);
      }
    } catch (err) {
      console.error("Failed to fetch control finding:", err);
    }
  }, [selectedControl?.title, assessmentId]);

  useEffect(() => {
    if (findingData) {
      setControlFinding(findingData.controlAssessmentFinding || "");
      setDetailedFinding(findingData.detailed_finding || "");
      setValidationCustomized(findingData.validationMethod?.customized || "");
      setCustomisedApproach(findingData.validationMethod?.customised_approach || "");
      setValidationDefined(findingData.validationMethod?.define || "");
      setDefineApproach(findingData.validationMethod?.define_approach || "");
      setAssessmentMode(findingData.modeOfAssessment?.mode || "");
      setCompensationText(findingData.modeOfAssessment?.compensation || "");
    }
  }, [findingData]);

  const handleChange = (panel: string) => (_event: React.SyntheticEvent, newExpanded: boolean) => {
    setExpanded(newExpanded ? panel : false);
  };

  const options = [
    { label: "In\nPlace", value: "In Place", color: "green" },
    { label: "Not in\nPlace", value: "Not in Place", color: "red" },
    { label: "Not\nTested", value: "Not Tested", color: "orange" },
    { label: "Not\nApplicable", value: "Not Applicable", color: "black" },
  ];

  const modeOfAssessmentOptions = [
    { label: "Remote", value: "Remote", color: "red" },
    { label: "In\nPlace", value: "In Place", color: "green" },
    { label: "Hybrid", value: "hybrid", color: "orange" },
  ];

  const radioButtonOptions = [
    { label: "Yes", value: "yes", color: "green" },
    { label: "No", value: "no", color: "red" },
  ];

  const submitControlFinding = async () => {
    const data: RocControlFindingDTO = {
      projectId: selectedProject?._id || "",
      assessmentId,
      controlNo: selectedControl?.title || "",
      controlAssessmentFinding: controlFinding as 'In Place' | 'Not in Place' | 'Not Tested' | 'Not Applicable',
      detailed_finding: detailedFinding,
      validationMethod: {
        name: "Validation Name",
        customized: validationCustomized as CustomizedEnumType,
        customised_approach: customisedApproach,
        define: validationDefined as CustomizedEnumType,
        define_approach: defineApproach,
      },
      modeOfAssessment: {
        mode: assessmentMode as ModeEnumType,
        compensation: compensationText,
      },
    };

    try {
      const response = await submitControlAssessment(axiosInstance, data);
      const res = response.data;
      if (res) {
        dispatch(setSelectedControlFinding(res));
      }
    } catch (err) {
      console.error("Failed to submit control finding", err);
    }
  };

  return {
    expanded,
    handleChange,
    submitControlFinding,
    controlFinding,
    setControlFinding,
    detailedFinding,
    setDetailedFinding,
    validationCustomized,
    setValidationCustomized,
    customisedApproach,
    setCustomisedApproach,
    validationDefined,
    setValidationDefined,
    defineApproach,
    setDefineApproach,
    assessmentMode,
    setAssessmentMode,
    compensationText,
    setCompensationText,
    options,
    modeOfAssessmentOptions,
    radioButtonOptions,
    fetchControlFinding
  };
};

export default useAssessmentDrawer;
