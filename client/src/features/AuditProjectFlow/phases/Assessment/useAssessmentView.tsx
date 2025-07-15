import { useDispatch, useSelector } from "react-redux";
import {
  setSortBy,
  setRequirementData,
  setStakeholderData,
  setDeviceData,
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
  setSelectedAssesmentId,
  selectAssessmentId,
  setSelectedControlFinding,
} from "../../../../redux/assessmentSlice";
import { AppDispatch, RootState } from "../../../../redux/store";
import reqConfig from "./configFiles/reqConfig";
import { useCallback, useEffect, useState } from "react";
import useAxios from "../../../../api/useAxios";
import {
  fetchAEData,
  fetchAEDataControl,
  fetchAEDataSubControl,
  fetchControlAssessment,
  fetchDeviceControlData,
  fetchDeviceHeaderApi,
  fetchDeviceSideBarData,
  fetchRocData,
} from "../../../../api/rocData";

export interface Control {
  title: string;
}
interface SubReq {
  title: string;
  controls: Control[];
}
interface DeviceCategory {
  category: string;
  deviceRef: string[];
}

interface DeviceSideBar {
  subReq: string;
  controls: string[];
}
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
  deviceRefFinding?: string;
}

const useAssessment = () => {
  const dispatch = useDispatch<AppDispatch>();
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const [header, setHeader] = useState<SidebarItem[]>([]);
  const [aeIntial, setAeIntial] = useState<SidebarItem>();
  const [aeSidebar, seteSideBar] = useState<SubReq[]>([]);
  const [aeStakeHolder, setAeStakeHolderl] = useState<string[]>([]);
  const [deviceDropDown, setDeviceDropDown] = useState<DeviceCategory[]>([]);
  const [selectedAE, setSelectedAE] = useState<string>("");
  const [deviceSideBar, setDeviceSideBar] = useState<DeviceSideBar[]>([]);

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

  const axiosInstance = useAxios();
  const assessmentId = useSelector(selectAssessmentId);

  const {
    selectedControlNoGap,
    selectedAEInternalAssessorGap,
  } = useSelector((state: RootState) => state.gapsRemediation);

  const fetchUniqueRocHeader = useCallback(
    async (subReq: string, controlTitle: string) => {
      console.log("triggered count");
      try {
        const response = await fetchRocData(
          axiosInstance,
          selectedProject?._id || "",
          selectedReq,
          subReq,
          controlTitle
        );

        const res = response.data;
        if (res && res.length > 0) {
          setHeader(res);
          dispatch(setSelectedControl({ title: res[0].controlNo }));
          dispatch(setSelectedAssesmentId(res[0].assessmentId));
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
      }
    },
    [axiosInstance, selectedProject?._id, selectedReq, dispatch] // dependencies
  );

  const fetchUniqueAE = async () => {
    try {
      const response = await fetchAEData(
        axiosInstance,
        selectedProject?._id || ""
      );
      const res = response.data;
      if (res) {

        dispatch(
          setSelectedReq(
            selectedAEInternalAssessorGap || res.firstData.AEInternalAssessor
          )
        );
        fetchcontrolAE(
          selectedAEInternalAssessorGap || res.firstData.AEInternalAssessor
        );
        setAeIntial(res.firstData);
        setAeStakeHolderl(res.primaryAEStakeholder);
        dispatch(
          setSelectedControl({
            title: selectedControlNoGap || res.firstData.controlNo,
          })
        );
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
        console.log("res.defaultControl", res);
        dispatch(setPhaseType(res.defaultControl.deviceType));
        setAeIntial(res.defaultControl);
        setDeviceDropDown(res.deviceInfo);
        dispatch(setSelectedControl({ title: res.defaultControl.controlNo }));
        dispatch(setSelectedReq(res.defaultControl.deviceRef));

        //dispatch(setPhaseType(res.defaultControl.))
      }
    } catch (err) {
      console.error("Failed to get signed URL for viewing", err);
    }
  };

  const fetchcontrolAE = async (name: string) => {
    try {
      const response = await fetchAEDataControl(
        axiosInstance,
        selectedProject?._id || "",
        name
      );
      const res = response.data;
      if (res) {
        setAeIntial(res.flatData[0]);
        seteSideBar(res.groupedData);

        dispatch(setSelectedControl({ title: res.flatData[0].controlNo }));
      }
    } catch (err) {
      console.error("Failed to get signed URL for viewing", err);
    }
  };

  const fetchSubcontrolAE = async (subReq: string, controlNo: string) => {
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

  const fetchDeviceSideBar = async (ref: string) => {
    try {
      const response = await fetchDeviceSideBarData(
        axiosInstance,
        selectedProject?._id || "",
        phaseType,
        ref
      );
      const res = response.data;
      if (res) {
        setDeviceSideBar(res.groupedControls);
        dispatch(setSelectedControl({ title: res.firstControlDoc.controlNo }));
        setAeIntial(res.firstControlDoc);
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

    const fetchControlFinding = useCallback(async () => {
      if (!selectedControl?.title || !assessmentId) return;
    
      try {
        const response = await fetchControlAssessment(
          axiosInstance,
          selectedControl.title,
          assessmentId
        );
        const res = response.data;
    
        if (!res.message) {
          dispatch(setSelectedControlFinding(res));
        } else {
          console.warn("Unexpected response format:", res);
        }
      } catch (err) {
        console.error("Failed to fetch control finding:", err);
      }
    }, [selectedControl?.title, assessmentId]);

  useEffect(() => {
    if (
      sortBy === "Requirement" &&
      selectedProject?.currentAuditStage == "assessment"
    ) {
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

  useEffect(() => {
    if (sortBy === "AE Internal Assessors") {
      fetchUniqueAE();
    }
    if (sortBy === "Device") {
      fetchDeviceHeader();
    }
  }, [sortBy]);

  useEffect(() => {
    if (sortBy === "Device") {
      fetchDeviceSideBar(selectedReq);
    }
  }, [selectedReq, phaseType]);

  useEffect(() => {
    fetchControlFinding();
  }, [selectedControl]);

  const handleSubReqToggle = (subReqId: string) => {
    dispatch(toggleSubReq(subReqId));
  };

  const handleControlClick = (control: Control | string) => {
    
    // console.log("jkahdgsckajsdykbcausydlakwsedfgcawsydgfc agsdbmc,kghasb dhcbjsad",control)
    const isStr = typeof control === "string";
    const title = isStr ? control : control.title;
    const subReq =
      "Sub-req-" +
      (title.split("-")[1]?.split(".").slice(0, -1).join(".") || "");
    if (typeof control != "string") {
      dispatch(setSelectedControl(control));
      if (sortBy === "Requirement") {
        fetchUniqueRocHeader(subReq, control.title);
      }
      if (sortBy === "AE Internal Assessors") {
        fetchSubcontrolAE(subReq, control.title);
      }
    }
    if (typeof control === "string") {
      if (sortBy === "Device") {
        fetchDeviceControl(subReq, control);
      }
    }
  };
  const handleOptionChange = (
    rowIndex: string,
    refIndex: string,
    newOption: string
  ) => {
    dispatch(
      setSelectedOptions({
        key: `${rowIndex}-${refIndex}`,
        value: newOption === "In Place",
      })
    );
  };

  const setAeStakeHolderlgapsdetails = (details: { title: string }) => {
    setSelectedReq(details.title); // details.title should be the device ref string
  };

  return {
    setAeStakeHolderlgapsdetails,
    sortBy,
    changeSortBy: (value: string) => dispatch(setSortBy(value)),
    requirementData,
    updateRequirementData: (data: string) => dispatch(setRequirementData(data)),
    stakeholderData,
    updateStakeholderData: (data: string) => dispatch(setStakeholderData(data)),
    deviceData,
    updateDeviceData: (data: string) => dispatch(setDeviceData(data)),
    selectedReq,
    setSelectedReq: (id: string) => {dispatch(setSelectedReq(id));
    },
    selectedControl,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    sidebarOpen,
    setSidebarOpen: (open: boolean) => dispatch(setSidebarOpen(open)),
    drawerOpen,
    setDrawerOpen: (open: boolean) => dispatch(setDrawerOpen(open)),
    reqConfig,
    phaseType,
    setPhaseType: (type: string) => dispatch(setPhaseType(type)),
    handleOptionChange,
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
    dispatch,
    setAeStakeHolderl,
    selectedAE,
    setSelectedAE,
  };
};

export default useAssessment;
