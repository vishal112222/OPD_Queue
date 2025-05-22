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
import { fetchAEData, fetchAEDataControl, fetchAEDataSubControl, fetchRocData } from "../../../../api/rocData";

interface Comment {
  Date: string;
  Comment: string;
}

export interface Control {
  title: string;
}

interface SubReq {
  title: string;
  controls: Control[];
}

export interface SidebarItem {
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
  const [aeIntial,setAeIntial] = useState<SidebarItem>();
  const [aeSidebar,seteSideBar] =  useState<SubReq[]>([])
  const [aeStakeHolder,setAeStakeHolderl] = useState<string[]>([]);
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

  const fetchUniqueRocHeader = async (subReq: string,controlTitle : string) => {
      try {
        const response = await fetchRocData(
          axiosInstance,
          selectedProject?._id || "",
          selectedReq,
          subReq,
          controlTitle,
        );
        const res = response.data;
        if (res) {
          console.log("check data",res)
          setHeader(res);
          dispatch(setSelectedControl({"title": res[0].controlNo}))
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchUniqueAE = async () => {
      try {
        const response = await fetchAEData(
          axiosInstance,
          selectedProject?._id || ""
        );
        const res = response.data;
        if (res) {
          console.log("check data",res)
          setAeIntial(res.firstData);
          setAeStakeHolderl(res.primaryAEStakeholder)
          dispatch(setSelectedControl({"title": res.firstData.controlNo}))
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchcontrolAE = async (name:string) => {
      try {
        const response = await fetchAEDataControl(
          axiosInstance,
          selectedProject?._id || "",
          name
        );
        const res = response.data;
        if (res) {
          console.log("res check",res)
           setAeIntial(res.flatData[0]);
           seteSideBar(res.groupedData)
          // setAeStakeHolderl(res.primaryAEStakeholder)
           dispatch(setSelectedControl({"title": res.flatData[0].controlNo}))
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchSubcontrolAE = async (subReq:string,controlNo:string) => {

      try {
        const response = await fetchAEDataSubControl(
          axiosInstance,
          selectedProject?._id || "",
          selectedReq,
          subReq,
          controlNo
        );
        const res = response.data;
        if (res) {
            setAeIntial(res[0]);
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };


  useEffect(()=>{
    
    if(sortBy === "Requirement") {
    const reqNumber = Number(selectedReq.split("-")[1]);
    const subReq = 'Sub-req-'+reqNumber+'.1';
    const controlTitle = `Control-${reqNumber}.1.1`;
      fetchUniqueRocHeader(subReq,controlTitle);
    }
  },[sortBy,selectedReq])

  useEffect(()=>{
    console.log("sortByValueChecked",sortBy)
     if(sortBy === "AE Internal Assessors") {
      fetchUniqueAE();
    }
  },[sortBy])

  

  const handleChange = (panel: string) => (_event: React.SyntheticEvent, newExpanded: boolean) => {
    setExpanded(newExpanded ? panel : false);
  };
  const handleSubReqToggle = (subReqId: string) => {
    dispatch(toggleSubReq(subReqId));
  };

  const handleControlClick = (control: Control) => {
    dispatch(setSelectedControl(control));
    if(sortBy === "Requirement") {
      const subReq = 'Sub-req-' + (control.title.split('-')[1]?.split('.').slice(0, -1).join('.') || '');
      fetchUniqueRocHeader(subReq,control.title);
    }
    if(sortBy === "AE Internal Assessors") {
      const subReq = 'Sub-req-' + (control.title.split('-')[1]?.split('.').slice(0, -1).join('.') || '');
      fetchSubcontrolAE(subReq,control.title)
    }
    
    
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
    setSelectedReq: (id: string) => {dispatch(setSelectedReq(id));},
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
    aeStakeHolder,
    aeIntial,
    fetchcontrolAE,
    aeSidebar
  };
};

export default useAssessment;
