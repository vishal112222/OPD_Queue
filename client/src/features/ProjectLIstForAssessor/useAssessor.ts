import { useState } from "react";
import { AppDispatch, RootState } from "../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { device, scopingQSTRNR, setSelectedQSTNR } from "../../redux/projectManagementSlice";
import { selectAssessmentId, setSelectedAssesmentId } from "../../redux/assessmentSlice";
import { submitAssessmentResponse } from "../../api/project";
import useAxios from "../../api/useAxios";

const useAssessor = () => {
  const axiosInstance = useAxios();
  const [complianceType, setComplianceType] = useState("");
  const [activeTab, setActiveTab] = useState("Current");
  const [currentTab, setCurrentTab] = useState("In Progress");
  const selectedProject = useSelector(  
    (state: RootState) => state.projectView.selectedProject
  );
  const navigate = useNavigate();
  const assessmentId = useSelector(selectAssessmentId);
  const dispatch = useDispatch<AppDispatch>();
  const project = useSelector((state: RootState) => state.projectView.selectedProject) 
    || JSON.parse(localStorage.getItem("selectedProject") || "null");

    const handleComplianceChange = (event: React.ChangeEvent<{ value: unknown }>) => {
  setComplianceType(event.target.value as string);
};
  const handleQstnrChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    setComplianceType(event.target.value as string);
  };
  const handleViewQSTNR = (qstnr: device) => {
    dispatch(setSelectedQSTNR(qstnr.questionnaire as scopingQSTRNR));
    dispatch(setSelectedAssesmentId(qstnr._id ?? qstnr.id ?? ""));
    navigate("/landing/digital-avatar");
  };


const handleSubmit = async ()=>{
    try 
    {
      if(selectedProject?._id)
      {
        await submitAssessmentResponse(axiosInstance, selectedProject._id, assessmentId);
      }
    } 
    catch (error) {
      console.error("Error updating password:", error);
    }
  }

  return {
    complianceType,
    setComplianceType,
    activeTab,
    setActiveTab,
    handleComplianceChange,
    currentTab, setCurrentTab,
    handleQstnrChange,
    project,
    navigate,
    dispatch,
    handleViewQSTNR,
    handleSubmit
  };
}

export default useAssessor