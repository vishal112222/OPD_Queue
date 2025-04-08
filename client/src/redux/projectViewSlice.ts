import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

export interface Project {
  id?: string ;
  projectName?: string;
  status?: string;
  assignedDate?: string;
  startDate?: string;
  pmo?: string;
  aePoc?: string;
  scopingQSTRNRData?: object
}

interface ProjectState {
  selectedProject: Project | null;
}

const initialState: ProjectState = {
  selectedProject: null,
};

const projectViewSlice = createSlice({
  name: "project",
  initialState,
  reducers: {
    setSelectedProject: (state, action: PayloadAction<Project>) => {
      state.selectedProject = action.payload;
      localStorage.setItem("selectedProject", JSON.stringify(action.payload)); 
    },
    clearSelectedProject: (state) => {
      state.selectedProject = null;
      localStorage.removeItem("selectedProject"); 
    },
  },
});

export const { setSelectedProject, clearSelectedProject } = projectViewSlice.actions;
export const selectSelectedProject = (state: RootState) => state.projectView.selectedProject || null;

export default projectViewSlice.reducer;
