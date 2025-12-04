import React, { useCallback, useEffect, useState } from "react";
import { AppDispatch, RootState } from "../../redux/store";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  scopingQSTRNR,
  setComplianceTypeFilter,
  setSearchFilter,
  setSelectedQSTNR,
} from "../../redux/projectManagementSlice";
import { fetchProjectQuestionaire } from "../../api/project";
import useAxios from "../../api/useAxios";
import { selectSelectedPhase, setSelectedPhase } from "../../redux/phaseSlice";
import { createDebounce } from "../../common/hooks/useDebouncedValue";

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

  const search = useSelector((state: RootState) => state.qstnrFilters.search);

  const [localSearchValue, setLocalSearchValue] = useState(search);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 700),
    [dispatch]
  );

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

    localSearchValue,
    handleSearchChange,

  };
};

export default useAEPoc;
