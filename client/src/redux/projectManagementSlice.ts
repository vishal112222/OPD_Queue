import { createSlice, PayloadAction } from "@reduxjs/toolkit";
// import { resetFilters } from "./userManagementSlice";

interface Project {
    id: number;
    projectName: string;
    projectClient: string;
    projectManager: string;
    projectCreatedAt: string;
    projectDueDate: string;
    projectStatus: string;
    projectPriority: string;
    projectDescription?: string;
    // projectTeamMembers: string[];
    // projectType: string;
    // projectProgress: number;
    // projectCost: number;
    // projectNotes: string;
    // projectAttachments: string[];
    // projectComments: string[];
    // projectTasks: string[];
}

interface ProjectFilter {
    search: string;
    projectStatus: string;
    projectPriority: string;
    currentPage: number;
    rowsPerPage: number;
    selectedRows: number[];
    viewMode: "list" | "grid";
    projects: Project[];
    editingProject: Project | null;
}

const initialState: ProjectFilter = {
    search: "",
    projectStatus: "",
    projectPriority: "",
    currentPage: 1,
    rowsPerPage: 5,
    selectedRows: [],
    viewMode: "list",
    projects: [
        { id: 1, projectName: "Project 1", projectClient: "Client 1", projectManager: "Manager 1", projectCreatedAt: "2023-01-01", projectDueDate: "2023-02-10", projectDescription: "Lorem", projectStatus: "Active", projectPriority: "High" },
        { id: 2, projectName: "Project 2", projectClient: "Client 2", projectManager: "Manager 2", projectCreatedAt: "2023-03-15", projectDueDate: "2023-04-05", projectDescription: "Lorem", projectStatus: "Inactive", projectPriority: "Medium" },
        { id: 3, projectName: "Project 3", projectClient: "Client 3", projectManager: "Manager 3", projectCreatedAt: "2022-06-20", projectDueDate: "2022-08-12", projectDescription: "Lorem", projectStatus: "Active", projectPriority: "Low" },
    ],
    editingProject: null,
};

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
        setProjectPriorityFilter: (state, action: PayloadAction<string>) => {
            state.projectPriority = action.payload;
        },
        setCurrentPage: (state, action: PayloadAction<number>) => {
            state.currentPage = action.payload;
        },
        setRowsPerPage: (state, action: PayloadAction<number>) => {
            state.rowsPerPage = action.payload;
        },
        setSelectedRows: (state, action: PayloadAction<number[]>) => {
            state.selectedRows = action.payload;
        },
        setEditingProject: (state, action: PayloadAction<Project | null>) => {
            state.editingProject = action.payload;
        },
        resetProjectFilters: (state) => {
            state.search = "";
            state.projectStatus = "";
            state.projectPriority = "";
            // state.currentPage = 1;
            // state.rowsPerPage = 5;
            // state.selectedRows = [];
            // state.viewMode = "list";
        },
        addProject: (state, action: PayloadAction<Project>) => {
            const newProject = { ...action.payload, id: state.projects.length + 1 };
            state.projects.push(newProject);
        },
        editProject: (state, action: PayloadAction<Project>) => {
            const index = state.projects.findIndex((project) => project.id === action.payload.id);
            state.projects[index] = action.payload;
        },
        deleteProject: (state, action: PayloadAction<number>) => {
            state.projects = state.projects.filter((project) => project.id !== action.payload);
        },

    },
});

// **🔹 Selector Function to Get Filtered Projects**

export const selectFilteredProjects = (state: { projectManagement: ProjectFilter }) => {
    const { search, projectStatus, projectPriority, projects } = state.projectManagement;

    return projects.filter((project) => {
            return (
                project.projectName.toLowerCase().includes(search.toLowerCase()) &&
                // (projectStatus ? project.projectStatus === projectStatus : true) &&
                // (projectPriority ? project.projectPriority === projectPriority : true)
                project.projectStatus.includes(projectStatus) &&
                project.projectPriority.includes(projectPriority)
            );
        })
};


export const { setViewMode,
    setSearchFilter,
    setProjectStatusFilter,
    setProjectPriorityFilter,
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