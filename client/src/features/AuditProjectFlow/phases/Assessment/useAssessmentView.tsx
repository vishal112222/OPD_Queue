import { useDispatch, useSelector } from "react-redux";
import {
  setSortBy,
  setRequirementData,
  setStakeholderData,
  setDeviceData,
  setModalData,
  setSelectedReq,
  setSelectedControl,
  toggleSubReq,
  setSidebarOpen,
  setDrawerOpen,
  setPhaseType,
  selectSortBy,
  selectRequirementData,
  selectStakeholderData,
  selectDeviceData,
  selectSelectedReq,
  selectSelectedControl,
  selectOpenSubReq,
  selectSidebarOpen,
  selectDrawerOpen,
  selectPhaseType,
  setSelectedOptions,
  setSelectedRow,
} from "../../../../redux/assessmentSlice";
import { AppDispatch } from "../../../../redux/store";
import reqConfig from "./configFiles/reqConfig";
import { useState } from "react";

interface Comment {
  Date: string;
  Comment: string;
}

interface Control {
  id: number;
  title: string;
  deviceName?: string;
}

const useAssessment = () => {
  const dispatch = useDispatch<AppDispatch>();

  const sortBy = useSelector(selectSortBy);
  const requirementData = useSelector(selectRequirementData);
  const stakeholderData = useSelector(selectStakeholderData);
  const deviceData = useSelector(selectDeviceData);
  const selectedReq = useSelector(selectSelectedReq);
  const selectedControl = useSelector(selectSelectedControl);
  const openSubReq = useSelector(selectOpenSubReq);
  const sidebarOpen = useSelector(selectSidebarOpen);
  const drawerOpen = useSelector(selectDrawerOpen);
  const phaseType = useSelector(selectPhaseType);
  const [expanded, setExpanded] = useState<string | false>("panel1");

  const handleChange = (panel: string) => (_event: React.SyntheticEvent, newExpanded: boolean) => {
    setExpanded(newExpanded ? panel : false);
  };
  const handleSubReqToggle = (subReqId: string) => {
    dispatch(toggleSubReq(subReqId));
  };

  const handleControlClick = (control: Control) => {
    dispatch(setSelectedControl(control));
  };

  const toggleDrawer = (isOpen: boolean) => {
    dispatch(setDrawerOpen(isOpen));
  };

  const openModal = (comments: Comment[], rowIndex: string) => {
    dispatch(setModalData({ id: rowIndex, content: "Comment Section", comments }));
  };

  const closeModal = () => {
    dispatch(setModalData(null));
  };

  const handleOptionChange = (rowIndex: string, refIndex: string, newOption: string) => {
    dispatch(setSelectedOptions({ key: `${rowIndex}-${refIndex}`, value: newOption === "In Place" }));
  };

  const handleRowClick = (deviceName: string, rowIndex: string) => {
    dispatch(setSelectedRow({ row: rowIndex, deviceName }));
  };

  return {
    sortBy,
    changeSortBy: (value: string) => dispatch(setSortBy(value)),
    requirementData,
    updateRequirementData: (data: string) => dispatch(setRequirementData(data)),
    stakeholderData,
    updateStakeholderData: (data: string) => dispatch(setStakeholderData(data)),
    deviceData,
    updateDeviceData: (data: string) => dispatch(setDeviceData(data)),
    selectedReq,
    setSelectedReq: (id: number) => dispatch(setSelectedReq(id)),
    selectedControl,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    sidebarOpen,
    setSidebarOpen: (open: boolean) => dispatch(setSidebarOpen(open)),
    drawerOpen,
    toggleDrawer,
    setDrawerOpen: (open: boolean) => dispatch(setDrawerOpen(open)),
    reqConfig,
    phaseType,
    setPhaseType: (type: string) => dispatch(setPhaseType(type)),
    openModal,
    closeModal,
    handleOptionChange,
    handleRowClick,
    expanded,
    handleChange,
  };
};

export default useAssessment;
