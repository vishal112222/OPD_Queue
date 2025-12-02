import React, { useEffect, useState } from "react";
import { AppDispatch, RootState } from "../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  scopingQSTRNR,
  setComplianceTypeFilter,
  setSelectedQSTNR,
} from "../../redux/projectManagementSlice";
import { fetchProjectQuestionaire } from "../../api/project";
import useAxios from "../../api/useAxios";
import { selectSelectedPhase, setSelectedPhase } from "../../redux/phaseSlice";

const useAEPoc = () => {
  const axiosInstance = useAxios();
  const complianceType = useSelector(
    (state: RootState) => state.projectManagement.complianceType
  );

  const [activeTab, setActiveTab] = useState("Current");
  const [currentTab, setCurrentTab] = useState("In Progress");

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const selectedPhase = useSelector(selectSelectedPhase);

  const [scopingDataArray, setScopingDataArray] = useState<scopingQSTRNR[]>([]);
  const project =
    useSelector((state: RootState) => state.projectView.selectedProject) ||
    JSON.parse(localStorage.getItem("selectedProject") || "null");

  //   const handleComplianceChange = (
  //     event: React.ChangeEvent<{ value: unknown }>
  //   ) => {
  // dispatch(setSelectedPhase(event.target.value as string))  };

  const handleComplianceChange = (
    event: React.ChangeEvent<{ value: unknown }>
  ) => {
    const newComplianceType = event.target.value as string;
    console.log("Compliance Type Changed:", newComplianceType);
    dispatch(setComplianceTypeFilter(newComplianceType));
  };

  const handleProjectPhase = (event: React.ChangeEvent<{ value: unknown }>) => {
    dispatch(setSelectedPhase(event.target.value as string));
  };

  const handleViewQSTNR = (qstnr: scopingQSTRNR) => {
    dispatch(setSelectedQSTNR(qstnr));
    navigate("/landing/digital-avatar");
  };
  useEffect(() => {
    const fetchData = async () => {
      if (project?._id) {
        const data = await fetchProjectQuestionaire(axiosInstance, project._id);
        setScopingDataArray(data);
      }
    };

    fetchData();
  }, [project]);


  useEffect(() => {
    dispatch(setComplianceTypeFilter(""));
    dispatch(setSelectedPhase(""));
  }, []);

  return {
    selectedPhase,
    complianceType,
    activeTab,
    setActiveTab,
    handleComplianceChange,
    handleProjectPhase,
    currentTab,
    setCurrentTab,
    project,
    navigate,
    dispatch,
    handleViewQSTNR,
    scopingDataArray,
    setScopingDataArray,
  };
};

export default useAEPoc;
