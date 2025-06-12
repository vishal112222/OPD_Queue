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
  setSelectedAssesmentId,
  selectAssessmentId,
  setSelectedControlFinding,
} from "../../../../redux/assessmentSlice";
import { AppDispatch, RootState } from "../../../../redux/store";
import reqConfig from "./configFiles/reqConfig";
import { useEffect, useState } from "react";
import useAxios from "../../../../api/useAxios";
import { fetchAEData, fetchAEDataControl, fetchAEDataSubControl, fetchControlAssessment, fetchControlQuestions, fetchDeviceControlData, fetchDeviceHeaderApi, fetchDeviceSideBarData, fetchRocData, RocControlFindingDTO, submitControlAssessment } from "../../../../api/rocData";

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
interface DeviceCategory  {
  category: string;
  deviceRef: string[];
};

interface DeviceSideBar  {
  subReq: string;
  controls: string[];
};
export interface SidebarItem {
  projectId: string;
  reqNo: string;
  subReqNo: string;
  controlNo: string;
  AEInternalAssessor: string;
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

interface AssessmentQuestion {
  projectId: string;
  controlNo: string;
  deviceRef: string;
  qstnID: string;
  qstnDesc: string;
  response: string;
  evidences: string[];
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
  const [deviceDropDown,setDeviceDropDown] = useState<DeviceCategory[]>([]);
  const [deviceSideBar,setDeviceSideBar] = useState<DeviceSideBar[]>([]);
  const [assessmentQuestions,setAssessmentQuestions] = useState<AssessmentQuestion[]>([]);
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
  const assessmentId = useSelector(selectAssessmentId);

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
          setHeader(res);
          dispatch(setSelectedControl({"title": res[0].controlNo}))
          dispatch(setSelectedAssesmentId(res[0].assessmentId))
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
          dispatch(setSelectedReq(res.firstData.primaryAEStakeholder));
           fetchcontrolAE(res.firstData.primaryAEStakeholder)
          setAeIntial(res.firstData);
          setAeStakeHolderl(res.primaryAEStakeholder)
          dispatch(setSelectedControl({"title": res.firstData.controlNo}))
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchDeviceHeader = async () => {
      try {
        const response = await fetchDeviceHeaderApi(
          axiosInstance,
          selectedProject?._id || ""
        );
        const res = response.data;
        if (res) {
          console.log("res.defaultControl",res)
            dispatch(setPhaseType(res.defaultControl.deviceType))
           setAeIntial(res.defaultControl);
           setDeviceDropDown(res.deviceInfo);
           dispatch(setSelectedControl({"title": res.defaultControl.controlNo}))
           dispatch(setSelectedReq(res.defaultControl.deviceRef))
          
           //dispatch(setPhaseType(res.defaultControl.))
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

    const fetchDeviceSideBar = async (ref:string) => {
      try {
        const response = await fetchDeviceSideBarData(
          axiosInstance,
          selectedProject?._id || "",
          phaseType,
          ref
        );
        const res = response.data;
        if (res) {
          setDeviceSideBar(res.groupedControls)
          dispatch(setSelectedControl({"title": res.firstControlDoc.controlNo}))
          setAeIntial(res.firstControlDoc)
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchDeviceControl = async (subReq:string,control:string) => {
      try {
        const response = await fetchDeviceControlData(
          axiosInstance,
          selectedProject?._id || "",
          phaseType,
          selectedReq,
          subReq,
          control
        );
        const res = response.data;
        if (res) {
          
          dispatch(setSelectedControl({"title":res[0].controlNo}))
          setAeIntial(res)
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchControlFinding = async () => {
      try {
        const response = await fetchControlAssessment(
          axiosInstance,
          selectedControl?.title || "",
          assessmentId
        );
        const res = response.data;
        if (res) {
          console.log("res",res)
          dispatch(setSelectedControlFinding(res))

        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const submitControlFinding = async (data: RocControlFindingDTO) => {
      try {
        
        const response = await submitControlAssessment(
          axiosInstance,
          data
        );
        const res = response.data;
        if (res) {
          dispatch(setSelectedControlFinding(res))
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    };

    const fetchControlFindingQuestions = async () => {
      try {
        const response = await fetchControlQuestions(
          axiosInstance,
          selectedControl?.title || "",
          selectedProject?._id || "",
        );
        const res = response.data;
        if (res) {
          console.log("res",res)
          setAssessmentQuestions(res)

        }
      } catch (err) {
        console.error( err);
      }
    };

    useEffect(() => {
      if (sortBy === "Requirement") {
        let reqNumber = Number(selectedReq?.split("-")[1]);
    
        if (!reqNumber) {
          reqNumber = 1;
          dispatch(setSelectedReq("Req-1"));
        }
    
        const subReq = `Sub-req-${reqNumber}.1`;
        const controlTitle = `Control-${reqNumber}.1.1`;
        fetchUniqueRocHeader(subReq, controlTitle);
      }
    }, [sortBy, selectedReq]);

  useEffect(()=>{
     if(sortBy === "AE Internal Assessors") {
      fetchUniqueAE();
    }
    if(sortBy === "Device"){
      fetchDeviceHeader()
    }
  },[sortBy])

  useEffect(()=>{
    if(sortBy === "Device") {
    fetchDeviceSideBar(selectedReq)
    }
  },[selectedReq,phaseType])

  useEffect(()=>{
    if(sortBy === "Device") {
    console.log("checked value",deviceDropDown)
    console.log("check device",phaseType)
    }
  },[deviceDropDown])

  const handleChange = (panel: string) => (_event: React.SyntheticEvent, newExpanded: boolean) => {
    console.log("hello world")
    setExpanded(newExpanded ? panel : false);
  };
  const handleSubReqToggle = (subReqId: string) => {
    dispatch(toggleSubReq(subReqId));
  };

  const handleControlClick = (control: Control | string) => {
    if (typeof control != 'string')
    {
        dispatch(setSelectedControl(control));
      if(sortBy === "Requirement") {
        const subReq = 'Sub-req-' + (control.title.split('-')[1]?.split('.').slice(0, -1).join('.') || '');
        fetchUniqueRocHeader(subReq,control.title);
      }
      if(sortBy === "AE Internal Assessors") {
        const subReq = 'Sub-req-' + (control.title.split('-')[1]?.split('.').slice(0, -1).join('.') || '');
        fetchSubcontrolAE(subReq,control.title)
      }
    }
    if (typeof control === 'string')
      {
        if(sortBy === "Device") {
          const subReq = 'Sub-req-' + (control.split('-')[1]?.split('.').slice(0, -1).join('.') || '');
          fetchDeviceControl(subReq,control)
        }
      }
  };

  const toggleDrawer = (isOpen: boolean) => {

    dispatch(setDrawerOpen(isOpen));
    if(isOpen){
      fetchControlFinding()
    }
    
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
    aeSidebar,
    deviceDropDown,
    fetchDeviceSideBar,
    deviceSideBar,
    fetchDeviceControl,
    fetchControlFinding,
    submitControlFinding,
    fetchControlFindingQuestions,
    assessmentQuestions
  };
};

export default useAssessment;
