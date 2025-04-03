import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

interface ProjectFormData {
  projectName: string;
  projectDescription: string;
  clientName: string;
  dba: string;
  website: string;
  pocName: string;
  contactNumber: number;
  email: string;
  isSameEntity: boolean;
  aeName: string;
  aeDba: string;
  aeWebsite: string;
  aePOC: string;
  aeContactNumber: number;
  aeEmail: string;
  auditTeamQSA: string;
  auditTeamQA: string;
  scopingQuestionnaire: string;
}

interface createNewProjectState {
  activeStep: number;
  formData: ProjectFormData;
  isLoading: boolean;
  error: string | null;
}

// Initial state
const initialState: createNewProjectState = {
  activeStep: 0,
  formData: {
    projectName: "",
    projectDescription: "",
    clientName: "",
    dba: "",
    website: "",
    pocName: "",
    contactNumber: 0,
    email: "",
    aeName: "",
    aeDba: "",
    aeWebsite: "",
    aePOC: "",
    aeContactNumber: 0,
    aeEmail: "",
    isSameEntity: true,
    auditTeamQSA: "",
    auditTeamQA: "",
    scopingQuestionnaire: "",
  },
  isLoading: false,
  error: null,
};

// Async thunk for submitting form data
export const submitProject = createAsyncThunk(
  "createNewProject/submitProject",
  async (formData: ProjectFormData, { rejectWithValue }) => {
    try {
        console.log("This is the formData", formData);
    //   const response = await axios.post("/api/projects", formData);
    //   return response.data;
    }catch (error: unknown) { 
        if (axios.isAxiosError(error)) {
          return rejectWithValue(error.response?.data || "Error submitting project");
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
    updateFormField: <K extends keyof ProjectFormData>(
        state: createNewProjectState,
        action: PayloadAction<{ field: K; value: ProjectFormData[K] }>
      ) => {
        state.formData[action.payload.field] = action.payload.value;
      },
    nextStep: (state) => {
      if (state.activeStep < 4) state.activeStep += 1;
    },
    prevStep: (state) => {
      if (state.activeStep > 0) state.activeStep -= 1;
    },
    setStep:(state, action:PayloadAction<number>) =>{
      if (state.activeStep > 0 && state.activeStep < 4 )  state.activeStep = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitProject.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(submitProject.fulfilled, (state) => {
        state.isLoading = false;
      })
      .addCase(submitProject.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

export const { updateFormField, nextStep, prevStep, setStep } = createNewProjectSlice.actions;
export default createNewProjectSlice.reducer;
