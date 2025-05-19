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
import { AppDispatch, RootState } from "../../../../redux/store";
import reqConfig from "./configFiles/reqConfig";
import { useEffect, useState } from "react";
import useAxios from "../../../../api/useAxios";
import { fetchRocData } from "../../../../api/rocData";

interface Comment {
  Date: string;
  Comment: string;
}

export interface Control {
  id: number;
  title: string;
  deviceName?: string;
}

// interface ControlItem {
//   controlNo: string;
// }

interface SidebarItem {
  projectId: string;
  reqNo: string;
  subReqNo: string;
  controlNo: string;
  stakeholder: string;
  deviceType: string;
  deviceRef: string;
  qstnrID: string;
  qstnrName: string;
  qstnID: string;
  qstnDesc: string;
  response: string;
  evidences: string[];
  qstnFinding: string;
  controlFinding: string;
}


const useAssessment = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selectedProject = useSelector(  
    (state: RootState) => state.projectView.selectedProject
  );
  const [header,setHeader] = useState<SidebarItem[]>([]);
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
  const axiosInstance = useAxios();
console.log("stakeholderData",requirementData)
  const fetchUniqueRocHeader = async () => {
    const trueKeys = Object.keys(openSubReq)
    .filter((key) => openSubReq[key])
    .map(Number);

    const lastTrueKey = trueKeys.length > 0 ? Math.max(...trueKeys) : 1;
    const reqNumber = Number(selectedReq.split("-")[1]);
    const subReq = 'Sub-req-'+reqNumber+'.'+lastTrueKey;
    const controlTitle = selectedControl
  ? selectedControl.title
  : `Control-${reqNumber}.${lastTrueKey}.1`;
      try {
        const response = await fetchRocData(
          axiosInstance,
          selectedProject?._id || "",
          selectedReq,
          subReq,
          controlTitle,
          sortBy,
          phaseType
        );
        const res = response.data;
        if (res) {
          console.log("check data",res)
          setHeader(res);
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };


  useEffect(()=>{
      fetchUniqueRocHeader();
  },[selectedControl,openSubReq,selectedReq,sortBy,phaseType])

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
    setSelectedReq: (id: string) => dispatch(setSelectedReq(id)),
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
    header,
  };
};

export default useAssessment;
