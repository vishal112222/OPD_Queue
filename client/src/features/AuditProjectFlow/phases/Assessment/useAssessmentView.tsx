import { useDispatch, useSelector } from "react-redux";
import {
  setSortBy,
  setRequirementData,
  setStakeholderData,
  setDeviceData,
  setSelectedOptions,
  setSelectedRow,
  setModalData,
  setNewComment,
  addComment,
  selectSortBy,
  selectRequirementData,
  selectStakeholderData,
  selectDeviceData,
  selectModalData,
  selectNewComment,
  selectSelectedOptions,
  selectSelectedRow,
} from "../../../../redux/assessmentSlice";
import { AppDispatch } from "../../../../redux/store";
import reqConfig from "./configFiles/reqConfig";
import { useState, useRef } from "react";

const useAssessment = () => {
  const dispatch = useDispatch<AppDispatch>();

  // Get Redux state
  const sortBy = useSelector(selectSortBy);
  const requirementData = useSelector(selectRequirementData);
  const stakeholderData = useSelector(selectStakeholderData);
  const deviceData = useSelector(selectDeviceData);
  const modalData = useSelector(selectModalData);
  const newComment = useSelector(selectNewComment);
  const selectedOptions = useSelector(selectSelectedOptions);
  const selectedRow = useSelector(selectSelectedRow);

  // UI state management
  const [openSubReq, setOpenSubReq] = useState<Record<string, boolean>>({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [PhaseType, setPhaseType] = useState("");
  
  // Initialize selectedReq with the first requirement's ID
  const [selectedReq, setSelectedReq] = useState<number>(
    reqConfig.length > 0 ? reqConfig[0].id : 1
  );
  
  const [selectedControl, setSelectedControl] = useState<any>(null);
  
  // Use ref to track if it's the first render
  const isInitialRender = useRef(true);

  // Simple handlers that won't cause infinite loops
  const handleControlClick = (control: any) => {
    setSelectedControl(control);
  };
  
  // Toggle sub-requirement section
  const handleSubReqToggle = (subReqId: number) => {
    setOpenSubReq((prev) => ({
      ...prev,
      [subReqId]: !prev[subReqId],
    }));
  };

  // Handle sorting
  const changeSortBy = (value: string) => dispatch(setSortBy(value));

  // Update data functions
  const updateRequirementData = (data: string) =>
    dispatch(setRequirementData(data));
  const updateStakeholderData = (data: string) =>
    dispatch(setStakeholderData(data));
  const updateDeviceData = (data: string) => dispatch(setDeviceData(data));

  // Handle modal actions
  const openModal = (comments: string[], rowIndex: string) => {
    dispatch(
      setModalData({ id: `${rowIndex}`, content: "Comment Section", comments })
    );
  };

  const closeModal = () => {
    dispatch(setModalData(null));
  };

  // Handle dropdown option selection
  const handleOptionChange = (
    rowIndex: string,
    refIndex: string,
    newOption: string
  ) => {
    dispatch(
      setSelectedOptions({ key: `${rowIndex}-${refIndex}`, value: newOption })
    );
  };

  // Handle row selection
  const handleRowClick = (deviceName: string, rowIndex: string) => {
    dispatch(setSelectedRow({ row: rowIndex, deviceName }));
  };

  // Handle comments
  const updateNewComment = (comment: string) =>
    dispatch(setNewComment(comment));
  const submitComment = () => dispatch(addComment());

  return {
    sortBy,
    changeSortBy,
    requirementData,
    updateRequirementData,
    stakeholderData,
    updateStakeholderData,
    deviceData,
    updateDeviceData,
    modalData,
    newComment,
    selectedOptions,
    selectedRow,
    openSubReq,
    handleSubReqToggle,
    sidebarOpen,
    setSidebarOpen,
    drawerOpen,
    setDrawerOpen,
    reqConfig,
    openModal,
    closeModal,
    handleOptionChange,
    handleRowClick,
    updateNewComment,
    submitComment,
    PhaseType,
    setPhaseType,
    selectedReq,
    setSelectedReq,
    selectedControl,
    handleControlClick,
  };
};

export default useAssessment;