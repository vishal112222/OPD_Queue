import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "axios";
import { getProjects } from "../api/project";

interface Project {
    projectId: number; 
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

interface ProjectFilter {
    search: string;
    projectStatus: string;
    currentPage: number;
    rowsPerPage: number;
    selectedRows: string[];  // Changed to string[] for MongoDB ObjectIds
    viewMode: "list" | "grid";
    projects: Project[];
    editingProject: Project | null;
    loading: boolean;
    error: string | null;
}

const initialState: ProjectFilter = {
    search: "",
    projectStatus: "",
    currentPage: 1,
    rowsPerPage: 5,
    selectedRows: [],
    viewMode: "list",
    projects: [
        { projectId: 1, name: "Project 1", description: "This is project 1", startDate: "2023-01-01", endDate: "2023-02-10", assignedUsers: ["user1", "user2"], createdBy: "admin", status: "Active" },
        { projectId: 2, name: "Project 2", description: "This is project 2", startDate: "2023-01-01", endDate: "2023-02-10", assignedUsers: ["user1", "user2"], createdBy: "admin", status: "Inactive" },
    ],
    editingProject: null,
    loading: false,
    error: null
};

export const fetchProjects = createAsyncThunk<Project[], AxiosInstance>(
    "projectManagement/fetchProjects",
    async (axiosInstance, { rejectWithValue }) => {
      try {
        const response = await getProjects(axiosInstance);
        console.log("API Response:", response);
        return response;
      } catch (error) {
        if (error instanceof Error) {
          return rejectWithValue(error.message);
        }
        return rejectWithValue('An unknown error occurred');
      }
    }
);

const projectManagementSlice = createSlice({
    name: "projectManagement",
    initialState,
    reducers: {
        setViewMode: (state, action: PayloadAction<"list" | "grid">) => {
            state.viewMode = action.payload;
        },
        setSearchFilter: (state, action: PayloadAction<string>) => {
            state.search = action.payload;
        },
        setProjectStatusFilter: (state, action: PayloadAction<string>) => {
            state.projectStatus = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
        setRowsPerPage: (state, action: PayloadAction<number>) => {
            state.rowsPerPage = action.payload;
        },
        setSelectedRows: (state, action: PayloadAction<string[]>) => {
            state.selectedRows = action.payload;
        },
        setEditingProject: (state, action: PayloadAction<Project | null>) => {
            state.editingProject = action.payload;
        },
        resetProjectFilters: (state) => {
            state.search = "";
            state.projectStatus = "";
        },
        addProject: (state, action: PayloadAction<Project>) => {
            state.projects.push(action.payload);
        },
        editProject: (state, action: PayloadAction<Project>) => {
            const index = state.projects.findIndex((project) => project.projectId === action.payload.projectId);
            if (index !== -1) {
                state.projects[index] = action.payload;
            }
        },
        deleteProject: (state, action: PayloadAction<number>) => {
            console.log("Deleting project:", action.payload);
            state.projects = state.projects.filter((project) => project.projectId !== action.payload);
        },
    },
    // extraReducers: (builder) => {
    //     builder
    //         .addCase(fetchProjects.pending, (state) => {
    //             state.loading = true;
    //             state.error = null;
    //         })
    //         .addCase(fetchProjects.fulfilled, (state, action) => {
    //             state.loading = false;
    //             state.projects = action.payload;
    //             state.error = null;
    //         })
    //         .addCase(fetchProjects.rejected, (state, action) => {
    //             state.loading = false;
    //             state.error = action.payload as string;
    //         });
    // }
});

// **🔹 Selector Function to Get Filtered Projects**
export const selectFilteredProjects = (state: { projectManagement: ProjectFilter }) => {
    const { search, projectStatus, projects } = state.projectManagement;

    return projects.filter((project) => {
        return (
            project.name.toLowerCase().includes(search.toLowerCase()) &&
            (projectStatus ? project.status === projectStatus : true)
        );
    });
};

export const { 
    setViewMode,
    setSearchFilter,
    setProjectStatusFilter,
    setCurrentPage,
    setRowsPerPage,
    setSelectedRows,
    setEditingProject,
    resetProjectFilters,
    addProject,
    editProject,
    deleteProject
} = projectManagementSlice.actions;

export default projectManagementSlice.reducer;