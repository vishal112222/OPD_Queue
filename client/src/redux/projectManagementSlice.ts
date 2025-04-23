import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "axios";
import { fetchProjectsOfLoginUser, getProjects } from "../api/project";
import { User } from "./userManagementSlice";
import { Question } from "./qstnrQuestion";

interface mongoDate{
    $date: string;
}

export interface auditEntity{
    pocEmail?: string;
    pocName:string;
    pocPhoneNumber?:string;
    assessedEntityname?:string;
    assessedDba?:string;
    assessedWebsiteLink?:string;
}

export interface QSA{
    id?:string;
    name?:string;
    email?:string;
    countryCode?:string;
    mobileNumber?:string;
    status?:string;
    qsaAssignedDate?:string;
    createDtTime?:string;
    updateDtTime?:string;
}

export interface QA{
    id?:string;
    name?:string;
    email?:string;
    countryCode?:string;
    mobileNumber?:string;
    status?:string;

}
interface SelectedClient {
    clientId?:string;
    clientName?:string;
    businessName?:string;
    pocEmailId?:string;
    pocContactNumber?:string;
    pocName?:string;
    websiteLink?:string;
}

interface scopingQSTRNR{
    _id?:string;
    title?:string;
    description?:string;
}

export interface device{
    deviceRefName?:string;
    deviceType?:string;
    questionnaire?:Question;
    department?:string;
    primaryAEStakeholder?:string[] | User[];
    ipAddress?:string;
    selectedDeviceVersion?:number;
}

export interface Project {
    clientInfo?:SelectedClient;
    _id?: string; 
    projectName: string;
    description?:string;
    currentAuditStage?: string;
    QSAInfo:QSA;
    QAInfo?:QA;
    updateDtTime: string;
    status?: string;
    tenantId?: string;
    auditEntity?: auditEntity;
    client?:string;
    scopingQSTRNRData?:scopingQSTRNR;
    device?:device[];
    __v?:number;
    AEStakeholders?:User[];
    createDtTime?:mongoDate;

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
    projects: [],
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
export const fetchProjectById = createAsyncThunk<Project, { axiosInstance: AxiosInstance; userId: string }>(
    "projectManagement/fetchProjectById",
    async ({ axiosInstance, userId }, { rejectWithValue }) => {
        try {
            const response = await fetchProjectsOfLoginUser(axiosInstance, userId); 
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
            const index = state.projects.findIndex((project) => project._id === action.payload._id);
            if (index !== -1) {
                state.projects[index] = action.payload;
            }
        },
        deleteProject: (state, action: PayloadAction<string>) => {
            state.projects = state.projects.filter((project) => project._id !== action.payload);
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProjects.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchProjects.fulfilled, (state, action) => {
                state.loading = false;
                state.projects = action.payload;
                state.error = null;
                console.log("This is the action.payload for the All projects fetch", action.payload)
            })
            .addCase(fetchProjects.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            }); 
            builder
            .addCase(fetchProjectById.fulfilled, (state, action) => {
                state.loading = false;
                console.log("This is the action.payload for the All projects fetch", action.payload)
               state.projects =Array.isArray(action.payload) ?  action.payload : [ action.payload]; 
                state.error = null;              
            })
            .addCase(fetchProjectById.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

// **🔹 Selector Function to Get Filtered Projects**
export const selectFilteredProjects = (state: { projectManagement: ProjectFilter }) => {
    const { search, projectStatus, projectStage, ongoingProjects, qsa, projects } = state.projectManagement;

    return projects.filter((project) => {
        const matchesSearch = project.projectName.toLowerCase().includes(search.toLowerCase());
        const matchesStatus = projectStatus ? project.status === projectStatus : true;
        const matchesStage = projectStage === "All" || project.currentAuditStage === projectStage;
        const matchesQsa = qsa === "All" || project.QSAInfo?.id === qsa;

        const projectLastUpdated = new Date(project.updateDtTime).getTime();
        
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