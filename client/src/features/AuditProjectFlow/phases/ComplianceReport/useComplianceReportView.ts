import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, useAppSelector } from "../../../../redux/store";
import {
  setSelectedReq,
  setSelectedSubReq,
  setSelectedControl,
  togglePageEdit,
  setVariables,
  resetChanges,
  setIsChanged,
  SubRequirement,
} from "../../../../redux/complianceReportSlice";
import data, { Requirement, Requirements } from "./reqConfig";
import {
  ControlStructure,
  ControlAnswer,
  MergedControl,
} from "../../../Roc_Parts/Part_2/types";
import { answersData } from "../../../Roc_Parts/Part_2/answersData";
import { getAppendixAControl } from "../../../../api/partOne";
import useAxios from "../../../../api/useAxios";

// Move these utility functions to the hook
const fetchAnswersFromDB = async (
  controlId: string
): Promise<ControlAnswer | null> => {
  try {
    const res =
      answersData.findings.find((finding) => finding.title === controlId) ||
      null;
    return res;
  } catch (err) {
    console.error("DB fetch error:", err);
  }
  return null;
};

const mergeControlData = (
  structure: ControlStructure,
  answer: ControlAnswer | null
): MergedControl => ({
  ...structure,
  assessmentFinding: answer?.assessmentFinding ?? "inPlace",
  compensatingControl: answer?.compensatingControl ?? false,
  customizedApproach: answer?.customizedApproach ?? false,
  assessmentFindingDesc: answer?.assessmentFindingDesc ?? "To be filled",
  assessorResponse: answer?.assessorResponse ?? [],
});

export const useComplianceReportView = () => {
  const dispatch = useDispatch();
  const {
    selectedReq,
    selectedSubReq,
    selectedControl,
    pageEdit,
    variables,
    isChanged,
  } = useSelector((state: RootState) => state.complianceReport);

  const [mergedControl, setMergedControl] = useState<MergedControl | null>(
    null
  );
  const [selectedPart, setSelectedPart] = useState<string | null>(null);

  // State for managing expanded requirements - MOVED FROM COMPONENT
  const [expandedReqs, setExpandedReqs] = useState<number[]>([]);
  const [expandedSubReqs, setExpandedSubReqs] = useState<number[]>([]);
  const axios = useAxios();
  const selectedProjectId = useAppSelector(
    (state: RootState) => state.projectView.selectedProject?._id
  );

  const getAppendixControlData = async (
    selectedControl: ControlStructure
  ): Promise<ControlAnswer | null> => {
    try {
      if (selectedProjectId && selectedControl?.title) {
        const response = await getAppendixAControl(
          selectedProjectId,
          selectedControl.title,
          axios
        );
        console.log("Fetched appendix control ✨", response);
        return response.data || null;
      }
    } catch (error) {
      console.error("Error fetching appendix control data:", error);
    }
    return null;
  };

  // Initialize the first part and requirement
  useEffect(() => {
    // Set the first part (part1) as default
    const firstPartKey = Object.keys(data)[0]; // 'part1'
    setSelectedPart(firstPartKey);

    // Set the first requirement from part1
    const firstPart = data[firstPartKey as keyof typeof data];
    if (
      firstPart &&
      firstPart.requirements &&
      firstPart.requirements.length > 0
    ) {
      const safeReq = {
        ...firstPart.requirements[0],
        id: firstPart.requirements[0].id,
        subReq:
          firstPart.requirements[0].subReq?.map((sub) => ({
            ...sub,
            id: sub.id,
            controls: (sub.controls ?? []).map((control) => ({
              ...control,
              controlId: String(control.id),
              controlTitle: control.title,
            })),
          })) ?? [],
      };
      dispatch(setSelectedReq(safeReq));
    }
  }, [dispatch]);

  // Handle merged control logic
  useEffect(() => {
    const getMergedControl = async () => {
      if (!selectedControl) {
        setMergedControl(null);
        return;
      }

      // Search for the control across all parts and requirements
      let structure: ControlStructure | undefined;

      for (const partKey in data) {
        const part = data[partKey as keyof typeof data];
        if (part && part.requirements) {
          structure = part.requirements
            .flatMap((r) => r.subReq || [])
            .flatMap((s) => s?.controls || [])
            .find(
              (ctrl) => String(ctrl?.title) === String(selectedControl.title)
            );

          if (structure) break;
        }
      }

      if (!structure) {
        setMergedControl(null);
        return;
      }

      if (selectedControl.title.startsWith("A")) {
        const answer = await getAppendixControlData(selectedControl);
        const merged = mergeControlData(structure, answer);
        setMergedControl(merged);
        return;
      } else {
        const answer = await fetchAnswersFromDB(selectedControl.title);
        const merged = mergeControlData(structure, answer);
        setMergedControl(merged);
      }
    };

    getMergedControl();
  }, [selectedControl]);

  // Get current requirements based on selected part - MOVED FROM COMPONENT
  const getCurrentRequirements = () => {
    if (!selectedPart) return [];
    const partKey = selectedPart;
    return (
      (data as Requirements)[partKey as keyof typeof data]?.requirements || []
    );
  };

  // Toggle requirement expansion - MOVED FROM COMPONENT
  const toggleReqExpansion = (reqId: number) => {
    setExpandedReqs((prev) =>
      prev.includes(reqId)
        ? prev.filter((id) => id !== reqId)
        : [...prev, reqId]
    );
  };

  // Toggle sub-requirement expansion - MOVED FROM COMPONENT
  const toggleSubReqExpansion = (subReqId: number) => {
    setExpandedSubReqs((prev) =>
      prev.includes(subReqId)
        ? prev.filter((id) => id !== subReqId)
        : [...prev, subReqId]
    );
  };

  // Handle requirement click with expansion
  const handleReqClickWithExpansion = (req: Requirement) => {
    handleReqClick(req);

    // Only toggle expansion if requirement has sub-requirements
    if (hasSubRequirements(req)) {
      toggleReqExpansion(req.id);
    }
  };

  // Handle sub-requirement click with expansion
  const handleSubReqClickWithExpansion = (subReq: SubRequirement) => {
    handleSubReqClick(subReq);
    if (hasControls(subReq)) {
      toggleSubReqExpansion(subReq.id);
    }
  };

  const handlePartClick = (partKey: string) => {
    setSelectedPart(partKey);
    dispatch(setSelectedReq(null));
    dispatch(setSelectedSubReq(null));
    dispatch(setSelectedControl(null));
    setExpandedReqs([]);
    setExpandedSubReqs([]);
  };

  const handleSubReqClick = (sub: SubRequirement) => {
    if (selectedSubReq?.id === sub.id) {
      dispatch(setSelectedSubReq(null));
      dispatch(setSelectedControl(null));
    } else {
      dispatch(setSelectedSubReq({ ...sub, controls: sub.controls ?? [] }));
      dispatch(setSelectedControl(null));
    }
  };

  const handleControlClick = (control: ControlStructure) => {
    dispatch(setSelectedControl(control));
  };

  const handleReqClick = (req: Requirement) => {
    // If requirement has no sub-requirements, handle it directly
    if (!hasSubRequirements(req)) {
      const transformedReq: Requirement = {
        ...req,
        id: req.id,
        subReq: [],
      };
      dispatch(setSelectedReq(transformedReq));
      // Clear sub-req and control selections since this requirement doesn't have them
      dispatch(setSelectedSubReq(null));
      dispatch(setSelectedControl(null));
      setExpandedSubReqs([]);
      setExpandedReqs(
        (prev) => (prev.includes(req.id) ? prev : [req.id]) // only keep current req expanded
      );
      return;
    }

    const transformedReq: Requirement = {
      ...req,
      id: req.id,
      subReq: req.subReq?.map((sub: SubRequirement) => ({
        ...sub,
        id: sub.id,
        controls: (sub.controls ?? []).map((control: ControlStructure) => ({
          ...control,
          id: Number(control.id), // Keep as number for ControlStructure
        })),
      })),
    };
    dispatch(setSelectedReq(transformedReq));
  };

  const handleSave = async () => {
    try {
      console.log("Saving variables:", variables);

      if (selectedControl) {
        console.log("Saving for control:", selectedControl.title);
      } else if (selectedSubReq && !selectedSubReq.controls) {
        console.log("Saving for subReq:", selectedSubReq.title);
      } else if (selectedReq && !hasSubRequirements(selectedReq)) {
        console.log("Saving for req:", selectedReq.reqName);
      }

      dispatch(resetChanges());
    } catch (error: unknown) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";
      const axiosError = error as { response?: { data: unknown } };
      console.error(
        "Error updating variables:",
        axiosError.response?.data || errorMessage
      );
    }
  };

  // Helper function to check if requirement has sub-requirements
  const hasSubRequirements = (req: Requirement) => {
    return req.subReq && req.subReq.length > 0;
  };

  // Helper functions for presentation logic
  const hasControls = (subReq: SubRequirement) =>
    subReq.controls && subReq.controls.length > 0;

  const isPartActive = (partKey: string) => selectedPart === partKey;
  const isReqActive = (reqId: number) => selectedReq?.id === reqId;
  const isSubReqActive = (subReqId: number) => selectedSubReq?.id === subReqId;
  const isControlActive = (controlTitle: string) =>
    selectedControl?.title === controlTitle;

  // Component mapping logic
  const getComponentKey = (title: string) => {
    const componentKeys = [
      "Contact Information",
      "Business Overview",
      "Scope of work",
      "Reviewed Environments",
      "Quarterly Scans",
      "Sampling and Evidences",
      "Appendix A3",
      "Appendix-B",
      "Appendix-C",
      "Appendix-D",
      "Appendix-E",
    ];
    return componentKeys.find((key) => key === title) || null;
  };

  // Prepare data for PCIReportView
  const getPCIReportData = () => {
    if (!selectedReq || !selectedSubReq || !selectedControl || !mergedControl) {
      return null;
    }

    return {
      requirements: [
        {
          reqId: selectedReq.id,
          reqTitle: selectedReq.reqName,
          reqDesc: selectedReq.reqDesc,
          subReq: [
            {
              subReqId: selectedSubReq.id,
              subReqTitle: selectedSubReq.title,
              subReqDesc: selectedSubReq.desc,
              controls: [mergedControl],
            },
          ],
          control: selectedControl,
        },
      ],
    };
  };

  return {
    // State
    selectedReq,
    selectedSubReq,
    selectedControl,
    selectedPart,
    pageEdit,
    variables,
    isChanged,
    mergedControl,
    data,
    expandedReqs, // ADDED
    expandedSubReqs, // ADDED

    // Actions
    handleSubReqClick,
    handleControlClick,
    handleReqClick,
    handlePartClick,
    handleSave,
    togglePageEdit: () => dispatch(togglePageEdit()),
    setSelectedReq: (req: Requirement) => dispatch(setSelectedReq(req)),
    setSelectedControl: (control: ControlStructure) =>
      dispatch(setSelectedControl(control)),
    setVariables: (vars: Record<string, string | number | boolean>) => {
      dispatch(setVariables(vars));
      dispatch(setIsChanged(true));
    },

    // Expansion functions - ADDED
    toggleReqExpansion,
    toggleSubReqExpansion,
    handleReqClickWithExpansion,
    handleSubReqClickWithExpansion,
    getCurrentRequirements,

    // Helper functions
    hasSubRequirements,
    hasControls,
    isPartActive,
    isReqActive,
    isSubReqActive,
    isControlActive,
    getComponentKey,
    getPCIReportData,
  };
};
