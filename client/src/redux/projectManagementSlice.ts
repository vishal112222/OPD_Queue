import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "axios";
import { getProjects } from "../api/project";

interface Project {
    projectId: number; 
    name: string;
    projectStage: string;
    qsa: string;
    qsaAssignedDate: string;
    lastUpdated: string;
    aePOC: string;
    status?: string;
    tenantId?: string;
    fileName?: string;
    filePath?: string;
    documentType?: string;
}

interface ProjectFilter {
    search: string;
    projectStatus: string;
    projectStage: string;
    ongoingProjects: string;
    qsa: string;
    currentPage: number;
    rowsPerPage: number;
    selectedRows: string[];
    viewMode: "list" | "grid";
    projects: Project[];
    editingProject: Project | null;
    loading: boolean;
    error: string | null;
}

const initialState: ProjectFilter = {
    search: "",
    projectStatus: "",
    projectStage: "All",
    ongoingProjects: "",
    qsa: "All",
    currentPage: 1,
    rowsPerPage: 5,
    selectedRows: [],
    viewMode: "list",
    projects: [
        { projectId: 1, name: "Project 1", projectStage: "Scoping", qsa: "Shreya Malhotra", qsaAssignedDate: "2025-02-02", lastUpdated: "2025-02-02", aePOC: "Eshmeet Kaur", status: "Active" },
        { projectId: 2, name: "Project 2", projectStage: "Assessment", qsa: "Neha Kapoor", qsaAssignedDate: "2025-03-01", lastUpdated: "2025-02-02", aePOC: "Shubham", status: "Inactive" },
    ],
    editingProject: null,
    loading: false,
    error: null
};

// **🔹 Fetch Projects from API**
export const fetchProjects = createAsyncThunk<Project[], AxiosInstance>(
    "projectManagement/fetchProjects",
    async (axiosInstance, { rejectWithValue }) => {
      try {
        const response = await getProjects(axiosInstance);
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
        setProjectStageFilter: (state, action: PayloadAction<string>) => {
            state.projectStage = action.payload;
        },
        setOngoingProjectsFilter: (state, action: PayloadAction<string>) => {
            state.ongoingProjects = action.payload;
        },
        setQsaFilter: (state, action: PayloadAction<string>) => {
            state.qsa = action.payload;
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
            state.projectStage = "All";
            state.ongoingProjects = "";
            state.qsa = "All";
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
    const { search, projectStatus, projectStage, ongoingProjects, qsa, projects } = state.projectManagement;

    return projects.filter((project) => {
        const matchesSearch = project.name.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = projectStatus ? project.status === projectStatus : true;
        const matchesStage = projectStage === "All" || project.projectStage === projectStage;
        const matchesQsa = qsa === "All" || project.qsa === qsa;

        // ✅ Ensure correct date parsing
        const projectLastUpdated = new Date(project.lastUpdated).getTime();
        
        let matchesOngoing = true;
        if (ongoingProjects) {
            const filterDate = new Date(ongoingProjects).getTime();
            if (!isNaN(filterDate)) {
                matchesOngoing = projectLastUpdated >= filterDate; // Compare timestamps
            }
        }

        return matchesSearch && matchesStatus && matchesStage && matchesOngoing && matchesQsa;
    });
};



export const { 
    setViewMode,
    setSearchFilter,
    setProjectStatusFilter,
    setProjectStageFilter,
    setOngoingProjectsFilter,
    setQsaFilter,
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