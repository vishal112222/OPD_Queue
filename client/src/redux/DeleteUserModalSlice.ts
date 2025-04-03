import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { deleteUsers } from '../api/user';
import { AxiosInstance } from 'axios';

interface User {
  id: number;
  name: string;
  email: string;
  roles: string[];
  countryCode: number;
  mobileNumber: number;
  status: string;
  __v: number;
}

const initialState = {
  isDeleteModalOpen: false,
  users: [] as User[],
  userIdToDelete: null as number | null,
};

export const deleteUser = createAsyncThunk<number, { userId: number; axiosInstance: AxiosInstance }>(
  'user/deleteUser',
    async ({ userId, axiosInstance }, { rejectWithValue }) => {
      try {
        const response = await deleteUsers(axiosInstance, userId);
        console.log("Delete User API response:", response.data);
        if(response.data.success){
        return userId;
        }else{
          return rejectWithValue(response.data.message);
        }
      } catch (error: any) {
        return rejectWithValue(error.response?.data?.message || "Failed to delete user");
      }
  }
)

const modalSlice = createSlice({
  name: 'userDeleteModal',
  initialState,
  reducers: {
    openDeleteModal: (state, action) => {
      state.isDeleteModalOpen = true;
      state.userIdToDelete = action.payload;
    },

    closeDeleteModal: (state) => {
      state.isDeleteModalOpen = false;
      state.userIdToDelete = null;
    },
  },
  
   extraReducers: (builder) => {
      builder
        .addCase(deleteUser.pending, (state) => {
          state.isDeleteModalOpen = true;
        })
        .addCase(deleteUser.fulfilled, (state, action) => {
          state.users = state.users.filter((user) => user.id !== action.payload);
          state.isDeleteModalOpen = false;
          state.userIdToDelete = null;
        })
        .addCase(deleteUser.rejected, (state, action) => {
          console.error(action.payload);
          state.isDeleteModalOpen = false;
        });
    },
});

export const { openDeleteModal, closeDeleteModal } = modalSlice.actions;
export default modalSlice.reducer;
