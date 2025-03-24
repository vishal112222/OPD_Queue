import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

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
    loading: boolean;
    error: string | null;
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
    loading: false,
    error: null
};

// Async thunk to fetch users from the API
export const fetchUsers = createAsyncThunk<User[]>(
    "userManagement/fetchUsers",
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get("http://localhost:8000/api/users/search", {
                withCredentials: true,
            });
            return response.data;
        } catch (error) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            }
            return rejectWithValue('An unknown error occurred');
        }
    }
);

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
            console.log('Setting status filter:', action.payload);
            state.status = action.payload;
            // Reset to first page when filter changes
            state.currentPage = 1;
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
    extraReducers: (builder) => {
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                console.log('Received users from API:', action.payload);
                console.log('Sample user status:', action.payload[0]?.status);
                state.loading = false;
                state.users = Array.isArray(action.payload) ? action.payload : [];
                state.error = null;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
});

// **🔹 Selector Function to Get Filtered Users**
export const selectFilteredUsers = (state: { userManagement: UserFilter }) => {
    const { users, search, roles, status } = state.userManagement;
    console.log('Current filters:', { search, roles, status });
    console.log('Users before filtering:', users);

    const filteredUsers = users.filter(user => {
        const matchesSearch = search === "" || 
            user.name.toLowerCase().includes(search.toLowerCase()) || 
            user.email.toLowerCase().includes(search.toLowerCase());
            
        const matchesRoles = roles.length === 0 || 
            roles.some(r => user.roles.includes(r));
            
        const matchesStatus = status === "" || 
            user.status.toLowerCase() === status.toLowerCase();

        console.log('Filtering user:', user.name, {
            matchesSearch,
            matchesRoles,
            matchesStatus,
            userStatus: user.status,
            selectedStatus: status
        });

        return matchesSearch && matchesRoles && matchesStatus;
    });

    console.log('Users after filtering:', filteredUsers);
    return filteredUsers;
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
