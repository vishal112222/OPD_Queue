import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { Control } from "../features/AuditProjectFlow/phases/Assessment/useAssessmentView";
import { RocControlFindingDTO } from "../api/rocData";

interface Comment {
  Date: string;
  Comment: string;
}

interface ModalData {
  id: string;
  content: string;
  comments: Comment[];
}

interface RowData {
  id: string;
  name: string;
}

interface AssessmentState {
  sortBy: string;
  requirementData: string;
  stakeholderData: string;
  deviceData: string;
  modalData: ModalData | null;
  newComment: string;
  selectedOptions: Record<string, boolean>;
  selectedRow: RowData | null;
  selectedDeviceName: string;
  selectedReq: string;
  selectedControl: Control | null;
  openSubReq: Record<string, boolean>;
  sidebarOpen: boolean;
  drawerOpen: boolean;
  phaseType: string;
  expandablePanelHeight: number;
  isExpandablePanelExpanded: boolean;
  selectedExpandableButton: string;
  assessmentId:string;
  ControlFinding: RocControlFindingDTO
}

const initialState: AssessmentState = {
  sortBy: "Requirement",
  requirementData: "",
  stakeholderData: "",
  deviceData: "",
  modalData: null,
  newComment: "",
  selectedOptions: {},
  selectedRow: null,
  selectedDeviceName: "",
  selectedReq: "Req-1",
  selectedControl: null,
  openSubReq: {},
  sidebarOpen: true,
  drawerOpen: false,
  phaseType: "Router",
  expandablePanelHeight: 250,
  isExpandablePanelExpanded: false,
  selectedExpandableButton: "Details",
  assessmentId: "",
  ControlFinding:{
    projectId: "",
    assessmentId: "",
    controlNo: "",
    controlAssessmentFinding: "In Place",
    detailed_finding: "",
    validationMethod: {
      name: "",
      customized: "yes",
      customised_approach: "",
      define: "yes",
      define_approach: ""
    },
    modeOfAssessment: {
      mode: "Remote",
      compensation: ""
    }
  }
};

const assessmentSlice = createSlice({
  name: "assessment",
  initialState,
  reducers: {
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
    setRequirementData: (state, action: PayloadAction<string>) => {
      state.requirementData = action.payload;
    },
    setStakeholderData: (state, action: PayloadAction<string>) => {
      state.stakeholderData = action.payload;
    },
    setDeviceData: (state, action: PayloadAction<string>) => {
      state.deviceData = action.payload;
    },
    setModalData: (state, action: PayloadAction<ModalData | null>) => {
      state.modalData = action.payload;
    },
    setNewComment: (state, action: PayloadAction<string>) => {
      state.newComment = action.payload;
    },
    addComment: (state) => {
      if (state.modalData && state.newComment) {
        state.modalData.comments.push({
          Date: new Date().toISOString().split("T")[0],
          Comment: state.newComment,
        });
        state.newComment = "";
      }
    },
    setSelectedOptions: (state, action: PayloadAction<{ key: string; value: boolean }>) => {
      state.selectedOptions[action.payload.key] = action.payload.value;
    },
    setSelectedRow: (state, action: PayloadAction<{ row: string; deviceName: string }>) => {
      state.selectedRow = { id: action.payload.row, name: action.payload.deviceName };
      state.selectedDeviceName = action.payload.deviceName;
    },
    setSelectedReq: (state, action: PayloadAction<string>) => {
      state.selectedReq = action.payload;
    },
    setSelectedControl: (state, action: PayloadAction<Control>) => {
      state.selectedControl = action.payload;
    },
    toggleSubReq: (state, action: PayloadAction<string>) => {
      state.openSubReq[action.payload] = !state.openSubReq[action.payload];
    },
    setSidebarOpen: (state, action: PayloadAction<boolean>) => {
      state.sidebarOpen = action.payload;
    },
    setDrawerOpen: (state, action: PayloadAction<boolean>) => {
      state.drawerOpen = action.payload;
    },
    setPhaseType: (state, action: PayloadAction<string>) => {
      state.phaseType = action.payload;
    },
    toggleExpandablePanel: (state) => {
      state.isExpandablePanelExpanded = !state.isExpandablePanelExpanded;
      state.expandablePanelHeight = state.isExpandablePanelExpanded ? (window.innerHeight * 3) / 4 : 250;
    },
    setSelectedExpandableButton: (state, action: PayloadAction<string>) => {
      state.selectedExpandableButton = action.payload;
    },
    setSelectedAssesmentId: (state, action: PayloadAction<string>) => {
      state.assessmentId = action.payload;
    },
    setSelectedControlFinding: (state, action: PayloadAction<RocControlFindingDTO>) => {
      state.ControlFinding = action.payload;
    }
  },
});

export const {
  setSortBy,
  setRequirementData,
  setStakeholderData,
  setDeviceData,
  setModalData,
  setNewComment,
  addComment,
  setSelectedOptions,
  setSelectedRow,
  setSelectedReq,
  setSelectedControl,
  toggleSubReq,
  setSidebarOpen,
  setDrawerOpen,
  setPhaseType,
  toggleExpandablePanel,
  setSelectedExpandableButton,
  setSelectedAssesmentId,
  setSelectedControlFinding
} = assessmentSlice.actions;

export const selectSortBy = (state: RootState) => state.assessment.sortBy;
export const selectRequirementData = (state: RootState) => state.assessment.requirementData;
export const selectStakeholderData = (state: RootState) => state.assessment.stakeholderData;
export const selectDeviceData = (state: RootState) => state.assessment.deviceData;
export const selectModalData = (state: RootState) => state.assessment.modalData;
export const selectSelectedReq = (state: RootState) => state.assessment.selectedReq;
export const selectSelectedControl = (state: RootState) => state.assessment.selectedControl;
export const selectOpenSubReq = (state: RootState) => state.assessment.openSubReq;
export const selectSidebarOpen = (state: RootState) => state.assessment.sidebarOpen;
export const selectDrawerOpen = (state: RootState) => state.assessment.drawerOpen;
export const selectPhaseType = (state: RootState) => state.assessment.phaseType;
export const selectAssessmentId = (state: RootState) => state.assessment.assessmentId;
export const selectControlFinding = (state: RootState) => state.assessment.ControlFinding;
export const selectExpandablePanelState = (state: RootState) => ({
  height: state.assessment.expandablePanelHeight,
  isExpanded: state.assessment.isExpandablePanelExpanded,
  selectedButton: state.assessment.selectedExpandableButton
});

export default assessmentSlice.reducer;
