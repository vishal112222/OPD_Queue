import { useEffect, useState } from "react";
import { SelectChangeEvent } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import {
  GapsRemediation,
  setActiveFilterRedux,
  setSelectedReqNo,
  setsetAEInternalAssesorGap,
} from "../../../../redux/GapsRemediationSlice";
import { AppDispatch, RootState } from "../../../../redux/store";
import usePhaseBreadcrumbs from "../../hooks/useAuditProjectPhases";
import {
  setSelectedControlNoGap,
  setSelectedReqNoGap,
  setSelectedSubReqNoGap,
  resetSelectedReqNoGap,
} from "../../../../redux/GapsRemediationSlice";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../../api/useAxios";
import { getSignedUrlAssessment } from "../../../../api/project";
import { Evidence } from "../../../../redux/assessmentSlice";
import { getLookup } from "../../../../api/lookup";
interface HoverData {
  color: string | undefined;
  percentage: number;
  x: number;
  y: number;
}
export interface GapRemediationDropdown {
  title: string;
  options: string[];
}

export interface GapCardProps {
  title: string;
  description?: string;
  totalGaps: number;
  completedGaps: number;
  onClick: () => void;
}

export interface LookupValue {
  code: string;
  name: string;
  value: string;
  _id: string;
}
export type IdentifiedGap = {
  _id: string;
  gapDesc: string;
  status: string;
  evidences: Evidence[];
  oldEvidence: Evidence[];
  resolutionComment?: string;
};

type StakeholderGap = {
  totalGaps: number;
  completedGaps: number;
  AEInternalAssessor: string;
  AEInternalAssessorname: string;
};

type DeviceType = { _id: string; name: string };

type DeviceGap = {
  deviceType?: string;
  deviceRef?: string;
  totalGaps: number;
  completedGaps: number;
};

// export interface Evidence {
//   name: string;
//   uploadedAt: string;
// }
// Define the type for the flattened gap object
export interface FlattenedGap {
  id: string;
  description: string;
  controlReference: string;
  AEInternalAssessor: string;
  AEInternalAssessorName: string;
  Status: string;
  previousEvidence: Evidence[];
  previousDate: string;
  latestEvidence: Evidence[];
  latestDate: string;
  resolutionComment: string;
  resolutionDate: string;
  originalId: string;
  ReqNo: string;
  subReqNo: string;
  originalIndex?: number;
  isFirstInGroup?: boolean;
  rowSpan?: number;
  uploadedAt?: string;
}

export const useGapAndRemediationView = () => {
  const axiosInstance = useAxios();
  const dispatch: AppDispatch = useDispatch();
  const navigate = useNavigate();
  const [openCommentModal, setOpenCommentModal] = useState(false);
  const [selectedComment, setSelectedComment] = useState("");
  const [deviceTypes, setDeviceTypes] = useState<DeviceType[]>([]);
  const [alldeviceGaps, setAlldeviceGaps] = useState<DeviceGap[]>([]);
  const [allStakeholderGaps, setAllStakeholderGaps] = useState<
    StakeholderGap[]
  >([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [assessorFilter, setAssessorFilter] = useState("All");

  const [requirementFilter, setRequirementFilter] = useState("Req 1");
  const [selectedRow, setSelectedRow] = useState<number | null>(null);
  const [hoverData, setHoverData] = useState<HoverData | null>(null);
  const {
    totalNoOfGaps,
    PendingClient,
    PendingQsa,
    selectedReqNo,
    gapRemediationDropdown,
    gapRemediationData,
    ActiveFilter,
    requirementsData,
  } = useSelector((state: RootState) => state.gapsRemediation);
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

  const setDropdownFilter = async (value: string) => {
    await dispatch(setSelectedReqNo(value));
    setRequirementFilter(value);
  };
  const handleTabClick = (tabName: string) => {
    setActiveFilter({ type: "tab", value: tabName });
    setDeviceCategory("");
  };
  const [deviceCategory, setDeviceCategory] = useState("");

  const handleDeviceChange = (event: SelectChangeEvent<string>) => {
    setActiveFilter({ type: "device", value: event.target.value });
    setDeviceCategory(event.target.value);
  };

  const handleEvidenceClick = async (evidenceUrl: string) => {
    try {
      const response = await getSignedUrlAssessment(axiosInstance, evidenceUrl);
      const signedUrl = response.data;
      window.open(signedUrl, "_blank"); // Open in new tab
    } catch (error) {
      console.error("Error fetching signed URL:", error);
    }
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

    // STATUS FILTER
    const matchesStatus =
      statusFilter === "All" ||
      (
        (gap.identifiedGaps[0] as unknown as GapsRemediation).status ?? ""
      ).toLowerCase() === statusFilter.toLowerCase();

    // ASSESSOR FILTER
    const matchesAssessor =
      assessorFilter === "All" ||
      (gap.AEInternalAssessor?.toLowerCase() ?? "").includes(
        assessorFilter.toLowerCase()
      );

    return matchesSearch && matchesStatus && matchesAssessor;
  });

  let globalGapCounter = 1;
  const flattenedGaps = filteredData.flatMap((item) =>
    Array.isArray(item.identifiedGaps) && item.identifiedGaps.length > 0
      ? (item.identifiedGaps as unknown as IdentifiedGap[]).map((gap) => {
          const previousEvidences = gap.oldEvidence.filter((ev) => ev.questionId !== "new") || [];
         const latestEvidences =
  gap.oldEvidence?.filter((ev) => ev.questionId === "new") || [];


          return {
            id: `GAP-${String(globalGapCounter++).padStart(3, "0")}`,
            description: gap?.gapDesc || "No description available",
            controlReference: item.controlNo || "N/A",
            AEInternalAssessor: item.AEInternalAssessor || "N/A",
            AEInternalAssessorName: item.AEInternalAssessorName || "N/A",
            Status: gap.status,
            previousEvidence: previousEvidences,
            previousDate: "",
            latestEvidence: latestEvidences,
            latestDate: "",
            resolutionComment: gap.resolutionComment || "",
            resolutionDate: "",
            originalId: gap._id,
            ReqNo: item.reqNo,
            subReqNo: item.subReqNo,
          };
        })
      : [
          {
            id: `GAP-${String(globalGapCounter++).padStart(3, "0")}`,
            description: "No gaps identified",
            controlReference: item.controlNo || "N/A",
            AEInternalAssessor: item.AEInternalAssessor || "N/A",
            AEInternalAssessorName: item.AEInternalAssessorName || "N/A",
            Status: item.status,
            previousEvidence: [],
            previousDate: "",
            latestEvidence: [],
            latestDate: "",
            resolutionComment: "",
            resolutionDate: "",
            originalId: item.id,
            ReqNo: item.reqNo,
            subReqNo: item.subReqNo,
          },
        ]
  );
  const statusData = [
    {
      label: "Total gaps",
      count: totalNoOfGaps,
      color: "#000000",
      type: "total",
    },
    {
      label: "Pending assessor",
      count: PendingClient,
      color: "#000000",
      type: "completed",
    },
    {
      label: "Pending QSA",
      count: PendingQsa,
      color: "#000000",
      type: "pending",
    },
  ];

  const [gapsStatus, setGapsStatus] = useState<string[]>([]);
  const loadStatus = async () => {
    try {
      const result = await getLookup("GapReview", axiosInstance);
      console.log("Lookup result:", result);

      const filterArray = result?.map((item: LookupValue) => item.value);

      setGapsStatus(filterArray);
    } catch (err) {
      console.error("Error loading gap status lookup:", err);
    }
  };

    const processGapsForMerging = (gaps: FlattenedGap[]): FlattenedGap[] => {
      const processed: FlattenedGap[] = [];
      const gapGroups: { [key: string]: FlattenedGap[] } = {};
  
      // Group gaps by ID and control reference
      gaps.forEach((gap, index: number) => {
        const groupKey = `${gap.id}-${gap.controlReference}`;
        if (!gapGroups[groupKey]) {
          gapGroups[groupKey] = [];
        }
        gapGroups[groupKey].push({ ...gap, originalIndex: index });
      });
  
      // Process each group
      Object.keys(gapGroups).forEach((groupKey: string) => {
        const group = gapGroups[groupKey];
        group.forEach((gap, indexInGroup: number) => {
          processed.push({
            ...gap,
            isFirstInGroup: indexInGroup === 0,
            rowSpan: group.length,
          });
        });
      });
  
      return processed;
    };
  const processedGaps = processGapsForMerging(flattenedGaps);

  // Get unique assessors from the data
  const uniqueAssessors = Array.from(
    new Set(flattenedGaps.map((gap) => gap.AEInternalAssessor).filter(Boolean))
  ).sort();

   const isEmail = (text: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(text);
  };
  return {
    isEmail,
    processedGaps,
    uniqueAssessors,
    handleDeviceChange,
    activeFilter,
    hoverData,
    handleMouseLeave,
    handleMouseEnter,
    handleTabClick,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    assessorFilter,
    setAssessorFilter,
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
    handleResolveClick,
    handleRowClick,
    filteredData,
    deviceTypes,
    setDeviceTypes,
    alldeviceGaps,
    setAlldeviceGaps,
    allStakeholderGaps,
    setAllStakeholderGaps,
    requirementsData,
    axiosInstance,
    dispatch,
    navigate,
    gapRemediationDropdown,
    setSelectedReqNoGap,
    PendingClient,
    PendingQsa,
    setDropdownFilter,
    handleEvidenceClick,
    flattenedGaps,
    statusData,
    deviceCategory,
    setDeviceCategory,
    gapsStatus,
    loadStatus,
    openCommentModal,
    setOpenCommentModal,
    selectedComment,
    setSelectedComment,
    processGapsForMerging,
  };
};
