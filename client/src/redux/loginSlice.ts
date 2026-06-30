import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { login, logout as logoutApi } from "../api/auth";
import axios, { AxiosInstance } from "axios";

interface LoginCredentials {
  userEmail: string;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: "SUPER_ADMIN" | "DOCTOR";
  doctorId?: string;
}

interface LoginState {
  loading: boolean;
  error: string | null;
  user: AuthUser | null;
  message?: string;
}

const initialState: LoginState = {
  loading: false,
  error: null,
  user: null,
};

export const loginUser = createAsyncThunk(
  "login/loginUser",
  async (
    { credentials, axiosInstance }: { credentials: LoginCredentials; axiosInstance: AxiosInstance },
    { rejectWithValue },
  ) => {
    try {
      const response = await login(axiosInstance, credentials);
      if (response.data.success) {
        return response.data.authState.user as AuthUser;
      }
      return rejectWithValue(response.data.message || "Invalid credentials");
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.message || "Invalid username or password");
      }
      return rejectWithValue("Invalid username or password");
    }
  },
);

export const logoutUser = createAsyncThunk(
  "login/logoutUser",
  async (axiosInstance: AxiosInstance) => {
    await logoutApi(axiosInstance);
  },
);

const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: {
    setMessage: (state, action) => {
      state.message = action.payload;
    },
    clearUser: (state) => {
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export const { setMessage, clearUser } = loginSlice.actions;
export default loginSlice.reducer;
