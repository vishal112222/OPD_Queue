import { useDispatch, useSelector } from "react-redux";
import {
  setSortBy,
  setRequirementData,
  setStakeholderData,
  setDeviceData,
  selectSortBy,
  selectRequirementData,
  selectStakeholderData,
  selectDeviceData,
  setSelectedOptions,
  setSelectedRow,
  setModalData,
} from "../../../../redux/assessmentSlice";
import { AppDispatch } from "../../../../redux/store";
import reqConfig from "./configFiles/reqConfig";
import { useState } from "react";
const useAssessment = () => {
  const dispatch = useDispatch<AppDispatch>();

  const sortBy = useSelector(selectSortBy);
  const requirementData = useSelector(selectRequirementData);
  const stakeholderData = useSelector(selectStakeholderData);
  const deviceData = useSelector(selectDeviceData);
  const [selectedReq, setSelectedReq] = useState(1);
  const [selectedControl, setSelectedControl] = useState(null);
  const [openSubReq, setOpenSubReq] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [PhaseType, setPhaseType] = useState("");

  const handleSubReqToggle = (subReqId) => {
    setOpenSubReq((prev) => ({
      ...prev,
      [subReqId]: !prev[subReqId],
    }));
  };

  const handleControlClick = (control) => {
    setSelectedControl(control);
  };

  const toggleDrawer = (isOpen) => {
    setDrawerOpen(isOpen);
  };

  const changeSortBy = (value: string) => {
    dispatch(setSortBy(value));
  };

  const updateRequirementData = (data: string) => {
    dispatch(setRequirementData(data));
  };

  const updateStakeholderData = (data: string) => {
    dispatch(setStakeholderData(data));
  };

  const updateDeviceData = (data: string) => {
    dispatch(setDeviceData(data));
  };
  const openModal = (comments, rowIndex) => {
    dispatch(
      setModalData({ id: `${rowIndex}`, content: "Comment Section", comments })
    );
  };

  const handleOptionChange = (rowIndex, refIndex, newOption) => {
    dispatch(
      setSelectedOptions({ key: `${rowIndex}-${refIndex}`, value: newOption })
    );
  };

  const handleRowClick = (deviceName, rowIndex) => {
    dispatch(setSelectedRow({ row: rowIndex, deviceName }));
  };
  const closeModal = () => {
    dispatch(setModalData({ id: "", content: "", comments: [] }));
  };
  const addComment = (rowIndex, newComment) => {
    dispatch(
      setModalData({
        id: `${rowIndex}`,
        content: "Comment Section",
        comments: [...(modalData?.comments || []), newComment],
      })
    );
  };

  return {
    sortBy,
    changeSortBy,
    requirementData,
    updateRequirementData,
    stakeholderData,
    updateStakeholderData,
    deviceData,
    updateDeviceData,
    selectedReq,
    setSelectedReq,
    selectedControl,
    setSelectedControl,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    sidebarOpen,
    setSidebarOpen,
    drawerOpen,
    toggleDrawer,
    setDrawerOpen,
    reqConfig,
    openModal,
    handleOptionChange,
    handleRowClick,
    PhaseType,
    setPhaseType,
    closeModal,
    addComment,
  };
};

export default useAssessment;
