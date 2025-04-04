import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosInstance } from "axios";
import { addProjects, updateProject } from "../api/project";

export interface auditEntity{
  pocEmail?: string;
  pocName?:string;
  pocPhoneNumber?:string;
  assessedEntityname?:string;
  assessedDba?:string;
  assessedWebsiteLink?:string;
}

export interface NewProject{
      // _id?: string; 
      projectName: string;
      description:string;
      currentAuditStage?: string;
      QSA?:string;
      QA?:string;
      client?:string;
      clientDBA?:string;
      clientWebsiteLink?:string;
      clientPocName?:string;
      clientContactNumber?:string;
      clientEmailAddress?:string;
      auditEntity?: auditEntity;
      status?: string;
      tenantId?: string;
      isSameEntity?:boolean;
      message?:string;
      scopingQSTRNR?:string;
      __v:number;
}

interface createNewProjectState {
  activeStep: number;
  ProjectId: string;
  Project: NewProject;
  isLoading: boolean;
  error: string | null;
}

// Initial state
const initialState: createNewProjectState = {
  activeStep: 0,
  ProjectId:"",
  Project: {
    client: "",
    description: "",
    projectName: "",
    clientDBA: "",
    clientWebsiteLink: "",
    clientPocName: "",
    clientContactNumber: "",
    clientEmailAddress: "",
    auditEntity: {
      pocEmail: "",
      pocName: "",
      pocPhoneNumber: "",
      assessedEntityname: "",
      assessedDba: "",
      assessedWebsiteLink: "",
    },
    status: "Active",
    QSA: "",
    QA: "",
    scopingQSTRNR: "",
    __v:0,
  },
  isLoading: false,
  error: null,
};

// Async thunk for submitting form data

export const submitProject = createAsyncThunk(
  "createNewProject/submitProject",
  async (
    {
      Project,
      axiosInstance,
    }: { Project: NewProject; axiosInstance: AxiosInstance },
    { rejectWithValue }
  ) => {
    try {
      console.log("This is the Project", Project);
      const response = await addProjects(axiosInstance, Project);
      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data || "Error submitting project"
        );
      }
      return rejectWithValue("An unexpected error occurred");
    }
  }
);

export const updateProjectAsync = createAsyncThunk(
  "createNewProject/updateProject",
  async (
    {
      updatedProjectData,
      axiosInstance,
    }: { updatedProjectData: Partial<NewProject>; axiosInstance: AxiosInstance },
    { getState, rejectWithValue }
  ) => {
    try {
      const state = getState() as { createNewProject: createNewProjectState };
      const projectId = state.createNewProject.ProjectId;

      console.log("This is the data being added in the updatedProjectData", updatedProjectData);
      
      const cleanUpdate = { ...updatedProjectData };
      delete cleanUpdate.isSameEntity;
      delete cleanUpdate.message;

      console.log("This is the data being added in the Cleaned Project data", cleanUpdate);
      
      const response = await updateProject(axiosInstance, projectId, cleanUpdate);

      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(
          error.response?.data || "Error updating project"
        );
      }
      return rejectWithValue("An unexpected error occurred");
    }
  }
);

// Slice definition
const createNewProjectSlice = createSlice({
  name: "createNewProject",
  initialState,
  reducers: {
    updateFormField: <K extends keyof NewProject>(
      state: createNewProjectState,
      action: PayloadAction<{ field: K; value: NewProject[K] }>
    ) => {
      state.Project[action.payload.field] = action.payload.value;
    },
    nextStep: (state) => {
      if (state.activeStep < 4) state.activeStep += 1;
    },
    prevStep: (state) => {
      if (state.activeStep > 0) state.activeStep -= 1;
    },
    setStep: (state, action: PayloadAction<number>) => {
      if (state.activeStep > 0 && state.activeStep < 4)
        state.activeStep = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(submitProject.fulfilled, (state, action) => {
        state.isLoading = false;
        state.ProjectId = action.payload.projectId;
        console.log("This is the action payload from submit project fulfilled", action.payload);
      })
      .addCase(submitProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateProjectAsync.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProjectAsync.fulfilled, (state, action) => {
        state.isLoading = false;
        state.Project = { ...state.Project, ...action.payload }; // Merge updated data
      })
      .addCase(updateProjectAsync.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { updateFormField, nextStep, prevStep, setStep } =
  createNewProjectSlice.actions;
export default createNewProjectSlice.reducer;
