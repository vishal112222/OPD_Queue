import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios, { AxiosInstance } from 'axios';
import { addProjects } from "../api/project";


interface Project {
    projectId?: number;  // Made optional since it's assigned by backend
    name: string;
    description: string;
    startDate: string;
    endDate: string;
    assignedUsers: string[];
    createdBy: string;
    status?: string;
    tenantId?: string;
    fileName?: string;
    filePath?: string;
    documentType?: string;
}

interface projectManagementState {
    isAddProjectModalOpen: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: projectManagementState = {
    isAddProjectModalOpen: false,
    loading: false,
    error: null,
};

interface AddProjectResponse{
    success: boolean;
    project: Project
}

export const addProject = createAsyncThunk<AddProjectResponse,{projectData: Project, axiosInstance: AxiosInstance}>(
    'addProjectmodal/createProject',
    async ({projectData, axiosInstance}, { rejectWithValue }) => {
        console.log("Making API request with project data:", projectData);
        try {
            const response = await addProjects(axiosInstance, projectData);
            return response.data;
        } catch (error: unknown) {       

                if (axios.isAxiosError(error)) {
                  return rejectWithValue(error.response?.data || 'Failed to create project');
                }
                return rejectWithValue('Invalid username or password');
                       
        }
    }
);

const newProjectModalSlice = createSlice({
    name: "addProjectmodal",
    initialState,
    reducers: {
        openAddNewProjectModal: (state) => {
            state.isAddProjectModalOpen = true;
        },
        closeAddNewProjectModal: (state) => {
            state.isAddProjectModalOpen = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addProject.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addProject.fulfilled, (state) => {
                state.loading = false;
                state.isAddProjectModalOpen = false;
            })
            .addCase(addProject.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    },
});

export const { openAddNewProjectModal, closeAddNewProjectModal } = newProjectModalSlice.actions;
export default newProjectModalSlice.reducer;