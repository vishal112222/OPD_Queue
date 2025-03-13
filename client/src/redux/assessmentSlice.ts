import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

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
  selectedOptions: Record<string, string>;
  selectedRow: RowData | null;
  selectedDeviceName: string;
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
      if (state.modalData && state.newComment.trim()) {
        state.modalData.comments.push({
          Date: new Date().toISOString().split("T")[0],
          Comment: state.newComment,
        });
        state.newComment = ""; // Clear comment input after adding
      }
    },
    setSelectedOptions: (
      state,
      action: PayloadAction<{ key: string; value: string }>
    ) => {
      state.selectedOptions[action.payload.key] = action.payload.value;
    },
    setSelectedRow: (
      state,
      action: PayloadAction<{ row: string; deviceName: string }>
    ) => {
      state.selectedRow = { id: action.payload.row, name: action.payload.deviceName };
      state.selectedDeviceName = action.payload.deviceName;
    },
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
} = assessmentSlice.actions;

export const selectSortBy = (state: RootState) => state.assessment.sortBy;
export const selectRequirementData = (state: RootState) => state.assessment.requirementData;
export const selectStakeholderData = (state: RootState) => state.assessment.stakeholderData;
export const selectDeviceData = (state: RootState) => state.assessment.deviceData;
export const selectModalData = (state: RootState) => state.assessment.modalData;
export const selectNewComment = (state: RootState) => state.assessment.newComment;
export const selectSelectedOptions = (state: RootState) => state.assessment.selectedOptions;
export const selectSelectedRow = (state: RootState) => state.assessment.selectedRow;

export default assessmentSlice.reducer;
