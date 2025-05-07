import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";
import { Project } from "./projectManagementSlice";


interface ProjectState {
  selectedProject: Project | null;
}

const initialState: ProjectState = {
  selectedProject: null,
  
};

const projectViewSlice = createSlice({
  name: "projectView",
  initialState,
  reducers: {
    setSelectedProject: (state, action: PayloadAction<Project>) => {
      state.selectedProject = action.payload;
    },
    clearSelectedProject: (state) => {
      state.selectedProject = null;
    },
    setCurrentAuditStage: (state, action) => {
      if (state.selectedProject) {
        state.selectedProject.currentAuditStage = action.payload;
      }
    },
   
  },
});

export const {
  setSelectedProject,
  clearSelectedProject,
  setCurrentAuditStage,
  
} = projectViewSlice.actions;

export const selectSelectedProject = (state: RootState) =>
  state.projectView.selectedProject || null;

export default projectViewSlice.reducer;
