import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface User {
    id: number;
    name: string;
    email: string;
    roles: string[];
    countryCode: number;
    mobileNumber: number;
    // dateJoined: string;
    // lastLogin: string;
    status: string;
    __v: number;
    // description?: string;
}

interface UserFilter {
    search: string;
    roles: string[] ;
    status: string;
    currentPage: number;
    rowsPerPage: number;
    selectedRows: number[];
    viewMode: "list" | "grid";
    users: User[];
    editingUser: User | null; 
}

const initialState: UserFilter = {
    search: "",
    roles: [],
    status: "",
    currentPage: 1,
    rowsPerPage: 5,
    selectedRows: [],
    viewMode: "list",
    users: [
        // { name: "John Doe", email: "john@example.com", role: "Admin", dateJoined: "2023-01-01", lastLogin: "2023-02-10", status: "Active" },
        // {name: "Jane Smith", email: "jane@example.com", role: "User", dateJoined: "2023-03-15", lastLogin: "2023-04-05", status: "Inactive" },
        // { , name: "Alice Johnson", email: "alice@example.com", role: "Manager", dateJoined: "2022-06-20", lastLogin: "2022-08-12", status: "Active" },
    ],
    editingUser: null,
};

const userManagementSlice = createSlice({
    name: "userManagement",
    initialState,
    reducers: {
        setViewMode: (state, action: PayloadAction<"list" | "grid">) => {
            state.viewMode = action.payload;
        },
        setSearchFilter: (state, action: PayloadAction<string>) => {
            state.search = action.payload;
        },
        setRoleFilter: (state, action: PayloadAction<string[]>) => {
            state.roles= action.payload;
        },
        setStatusFilter: (state, action: PayloadAction<string>) => {
            state.status = action.payload;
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
        resetFilters: (state) => {
            state.search = "";
            state.roles = [];
            state.status = "";
        },
        addUser: (state, action: PayloadAction<User>) => {
            const newUser = { ...action.payload };
            state.users.push(newUser);
        },
        editUser: (state, action: PayloadAction<User>) => {
            const index = state.users.findIndex(user => user.id === action.payload.id);
            if (index !== -1) {
                state.users[index] = action.payload;
            }
        },
        setEditingUser: (state, action: PayloadAction<User | null>) => {
            // console.log("Setting editingUser:", action.payload);  // Debugging log
            state.editingUser = action.payload;
            console.log("Updated state:", state.editingUser);  // Confirm state update
        },
        deleteUser: (state, action: PayloadAction<number>) => {
            state.users = state.users.filter(user => user.id !== action.payload);
        },
    },
});

// **🔹 Selector Function to Get Filtered Users**
export const selectFilteredUsers = (state: { userManagement: UserFilter }) => {
    const { users, search, roles, status } = state.userManagement;

    return users.filter(user => {
        return (
            (search === "" || user.name.toLowerCase().includes(search.toLowerCase())) || user.email.toLowerCase().includes(search.toLowerCase()) &&
            (roles.length === 0 || roles.some(r => user.roles.includes(r))) &&
            (status === "" || user.status === status)
        );
    });
};

export const {
    setSearchFilter,
    setRoleFilter,
    setStatusFilter,
    setViewMode,
    resetFilters,
    setCurrentPage,
    setRowsPerPage,
    addUser, 
    editUser, 
    deleteUser,
    setEditingUser,
    setSelectedRows,
    
} = userManagementSlice.actions;

export default userManagementSlice.reducer;
