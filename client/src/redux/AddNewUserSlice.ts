import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "axios";
import { addUsers } from "../api/user";

export interface User {
    name: string;
    email: string;
    password: string;
    username: string;
    roles: string[];
    countryCode: number;
    mobileNumber: number;
    status: string;
    __v: number;
}

interface UserManagementState {
    isAddUserModalOpen: boolean;
    users: User[];
    loading: boolean;
    error: string | null;
}

const initialState: UserManagementState = {
    isAddUserModalOpen: false,
    loading: false,
    error: null,
    users: [],
};

interface AddUserResponse{
    success: boolean;
    user: User;
}

export const addUser= createAsyncThunk<AddUserResponse,{ userData: User, axiosInstance: AxiosInstance }>(
    "/user/createuser",
    async ({ userData, axiosInstance }, { rejectWithValue }) => {
        console.log("Making API request with data:", userData);
        try {
            const response = await addUsers(axiosInstance, userData);
            console.log("Add User API response:", response.data);
            return response;
        }
        catch (error: unknown) {
            if (error instanceof Error) {
                return rejectWithValue(error.message);
            } else {
                return rejectWithValue(error as string || "Something went wrong");
            }
        }
    });


const newUserModalSlice = createSlice({
    name: "usermodal",
    initialState,
    reducers: {
        openAddNewUserModal: (state) => {
            state.isAddUserModalOpen = true;
          },
          closeAddNewUserModal: (state) => {
            state.isAddUserModalOpen = false;
          },
        toggleAddUserModal: (state, action: PayloadAction<boolean>) => {
            state.isAddUserModalOpen = action.payload;
        },
    },
    extraReducers: (builder) => {
            builder
                .addCase(addUser.pending, (state) => {
                    state.loading = true;
                    state.error = null;
                    console.log("Inside the pending state");
                })
                .addCase(addUser.fulfilled, (state, action) => {
                    state.loading = false;
                    state.users.push(action.payload.user);
                    console.log("Inside the fulfilled state");
                })
                .addCase(addUser.rejected, (state, action) => {
                    state.loading = false;
                    state.error = action.payload as string;
                    console.error("API Call Failed with error:", action.payload);  // Log the full error
                    console.log("Error details:", action.error);
                    console.log("Inside the rejected state");
                });
        },
});

export const { toggleAddUserModal, openAddNewUserModal, closeAddNewUserModal } = newUserModalSlice.actions;
export default newUserModalSlice.reducer;
