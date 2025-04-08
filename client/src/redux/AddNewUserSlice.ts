import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { AxiosInstance } from "axios";
import { addUsers, getAllRoles } from "../api/user";

export interface User {
    id?: string ;
    name: string;
    email: string;
    password?: string;
    username?: string;
    roles: string[];
    countryCode: number;
    mobileNumber: number;
    status: string | undefined;

    
    __v: number;
}

interface UserManagementState {
    isAddUserModalOpen: boolean;
    users: User[];
    loading: boolean;
    error: string | null;
    dropdownRoles: string[],
}

const initialState: UserManagementState = {
    isAddUserModalOpen: false,
    loading: false,
    error: null,
    users: [],
    dropdownRoles: [],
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
    export const fetchRoles = createAsyncThunk(
        "roles/fetchRoles",
        async (axiosInstance: AxiosInstance, { rejectWithValue }) => {
          try {
            const response = await getAllRoles(axiosInstance);
            return response.data.values
            .filter((item: { value: string }) => item.value !== "SuperAdmin")
            .map((item: { value: string }) => item.value);
          } catch (error) {
            console.error("Error fetching roles:", error);
            return rejectWithValue(error as string || "Something went wrong");
          }
        }
      );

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
                    console.error("API Call Failed with error:", action.payload); 
                    console.log("Error details:", action.error);
                    console.log("Inside the rejected state");
                });

                builder
                .addCase(fetchRoles.pending, (state) => {
                  state.loading = true;
                  state.error = null;
                })
                .addCase(fetchRoles.fulfilled, (state, action) => {
                  state.loading = false;
                  state.dropdownRoles = action.payload;
                  console.log("action.payload",action.payload);
                })
                .addCase(fetchRoles.rejected, (state, action) => {
                  state.loading = false;
                  state.error = action.payload as string;
                });
        },
});

export const { toggleAddUserModal, closeAddNewUserModal,openAddNewUserModal,   } = newUserModalSlice.actions;
export default newUserModalSlice.reducer;
