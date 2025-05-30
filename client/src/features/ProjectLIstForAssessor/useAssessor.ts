import { useState } from "react";
import { AppDispatch, RootState } from "../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { scopingQSTRNR, setSelectedQSTNR } from "../../redux/projectManagementSlice";

const useAssessor = () => {
      const [complianceType, setComplianceType] = useState("");
      const [activeTab, setActiveTab] = useState("Current");
      const [currentTab, setCurrentTab] = useState("In Progress");
       const navigate = useNavigate();
      const dispatch = useDispatch<AppDispatch>();
        const project = useSelector((state: RootState) => state.projectView.selectedProject) 
          || JSON.parse(localStorage.getItem("selectedProject") || "null");
      
      const handleComplianceChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    setComplianceType(event.target.value as string);
  };
      const handleQstnrChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    setComplianceType(event.target.value as string);
  };
   const handleViewQSTNR = (qstnr: scopingQSTRNR) => {
    dispatch(setSelectedQSTNR(qstnr));
    navigate("/landing/digital-avatar");
  };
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
    handleViewQSTNR
  };
}

export default useAssessor