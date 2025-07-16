import { useEffect, useState } from 'react';
import { SelectChangeEvent } from "@mui/material";
import { useDispatch, useSelector } from 'react-redux';
import { GapsRemediation, setActiveFilterRedux, setsetAEInternalAssesorGap } from '../../../../redux/GapsRemediationSlice';
import { AppDispatch, RootState } from '../../../../redux/store';
import usePhaseBreadcrumbs from '../../hooks/useAuditProjectPhases';
import {

  setSelectedControlNoGap,
  setSelectedReqNoGap,
  setSelectedSubReqNoGap,
  resetSelectedReqNoGap,
} from "../../../../redux/GapsRemediationSlice";
import { useNavigate } from 'react-router-dom';
import useAxios from '../../../../api/useAxios';
interface HoverData {
  color: string | undefined;
  percentage: number;
  x: number;
  y: number;
}
type StakeholderGap = {
  totalGaps: number;
  completedGaps: number;
  AEInternalAssessor: string;
};

type DeviceType = { _id: string; name: string };

type DeviceGap = {
  deviceType?: string;
  deviceRef?: string;
  totalGaps: number;
  completedGaps: number;
};
const useGapAndRemediationView = () => {
  const axiosInstance = useAxios();
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();

  const [deviceTypes, setDeviceTypes] = useState<DeviceType[]>([]);
    const [alldeviceGaps, setAlldeviceGaps] = useState<DeviceGap[]>([]);
    const [allStakeholderGaps, setAllStakeholderGaps] = useState<StakeholderGap[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All Status");
    const [requirementFilter, setRequirementFilter] = useState("Req 1");
    const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [hoverData, setHoverData] = useState<HoverData | null>(null);
   const { totalNoOfGaps, PendingClient, PendingQsa, selectedReqNo,gapRemediationDropdown, gapRemediationData, ActiveFilter ,requirementsData} =
      useSelector((state: RootState) => state.gapsRemediation);
      
        const selectedProject = useSelector(
          (state: RootState) => state.projectView.selectedProject
        );
  
      const { handlePhaseClick } = usePhaseBreadcrumbs();
 const [activeFilter, setActiveFilter] = useState<{
  type: "tab" | "device" | null;
  value: string;
}>({ type: "tab", value: ActiveFilter.value ?? "Requirement" });

useEffect(() => {
  dispatch(setActiveFilterRedux(activeFilter));

}, [activeFilter]);

 const handleTabClick = (tabName: string) => {
  setActiveFilter({ type: "tab", value: tabName });
};

const handleDeviceChange = (event: SelectChangeEvent<string>) => {
  setActiveFilter({ type: "device", value: event.target.value });
};

  const handleMouseLeave = () => {
    setHoverData(null);
  };

  const handleMouseEnter = (
    percentage: number,
    color: string,
    event: React.MouseEvent<SVGCircleElement, MouseEvent>
  ) => {
    const { clientX, clientY } = event;
    setHoverData({ percentage, x: clientX, y: clientY, color });
  };
 const handleResolveClick = (
  reqNo: string,
  controlNo: string,
  subReqNo: string,
  AEInternalAssesor: string
) => {
  console.log(reqNo, controlNo, subReqNo);
  // Dispatch values to Redux
  dispatch(setSelectedReqNoGap(reqNo));
  dispatch(setSelectedControlNoGap(controlNo));
  dispatch(setSelectedSubReqNoGap(subReqNo));
  dispatch(setsetAEInternalAssesorGap(AEInternalAssesor));

  handlePhaseClick("assessment");
  resetSelectedReqNoGap();
};
 const handleRowClick = (index: number) => {
    setSelectedRow(selectedRow === index ? null : index);
  };

 
const filteredData = gapRemediationData?.filter((gap) => {
  const matchesSearch =
    (gap.id?.toLowerCase() ?? "").includes(searchTerm.toLowerCase()) ||
    (gap.controlNo?.toLowerCase() ?? "").includes(searchTerm.toLowerCase());
 const normalizedStatusFilter = statusFilter.trim().toLowerCase();
const matchesStatus =
  normalizedStatusFilter === "all status" ||
  ((gap.identifiedGaps[0] as unknown) as GapsRemediation).status?.toLowerCase() === normalizedStatusFilter;

  return matchesSearch && matchesStatus;
});

  return {handleDeviceChange,activeFilter, hoverData, handleMouseLeave, handleMouseEnter, handleTabClick,searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    requirementFilter,
    setRequirementFilter,
    selectedRow,
    setSelectedRow, 
    totalNoOfGaps,
    selectedReqNo,
    gapRemediationData,
    ActiveFilter,
    selectedProject,
    handlePhaseClick,
    handleResolveClick  ,
    handleRowClick,
    filteredData,
    deviceTypes,
    setDeviceTypes,
    alldeviceGaps,
    setAlldeviceGaps,
    allStakeholderGaps,
    setAllStakeholderGaps,
    requirementsData,
    axiosInstance,dispatch,navigate,
      gapRemediationDropdown,
      setSelectedReqNoGap,
      PendingClient,
      PendingQsa,
  };
};

export default useGapAndRemediationView;
