import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { Project } from "./projectManagementSlice";

interface SnackbarState {
  open: boolean;
  message: string;
  severity: "success" | "error" | "info" | "warning";
}

interface ProjectState {
  selectedProject: Project | null;
  snackbar: SnackbarState;
}

const initialState: ProjectState = {
  selectedProject: null,
  snackbar: {
    open: false,
    message: "",
    severity: "info",
  },
};

const projectViewSlice = createSlice({
  name: "projectView",
  initialState,
  reducers: {
    setSelectedProject: (state, action: PayloadAction<Project>) => {
      state.selectedProject = action.payload;
      console.log("After setSelectedProject, keys: ", Object.keys(state))
    },
    clearSelectedProject: (state) => {
      state.selectedProject = null;
    },
    setCurrentAuditStage: (state, action) => {
      if (state.selectedProject) {
        state.selectedProject.currentAuditStage = action.payload;
      }
    },
    showSnackbar: (
      state,
      action: PayloadAction<{
        message: string;
        severity: "success" | "error" | "info" | "warning";
      }>
    ) => {
      state.snackbar = {
        open: true,
        message: action.payload.message,
        severity: action.payload.severity,
      };
    },

    closeSnackbar: (state) => {
      state.snackbar.open = false;
    },
  },
});

export const {
  setSelectedProject,
  clearSelectedProject,
  setCurrentAuditStage,
  showSnackbar,
  closeSnackbar,
} = projectViewSlice.actions;

export const selectSelectedProject = (state: RootState) =>
  state.projectView.selectedProject || null;

export default projectViewSlice.reducer;
