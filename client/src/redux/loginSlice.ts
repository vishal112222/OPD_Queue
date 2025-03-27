import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { login } from "../api/auth";
import axios, { AxiosInstance } from "axios";
 
interface LoginCredentials {
  userEmail: string;
  password: string;
}

interface loginUserResponseDetails {
  email: string;
  roles: string[];
  tenantId: string;
}

interface MenuItem {
  id: number;
  path: string;
  icon: string;
  label: string;
  tooltip: string;
}
  
interface LoginState {  
  username: string;
  userMenu: MenuItem[] | null;
  loading: boolean;
  error: string | null;
  user: loginUserResponseDetails | null;
}
  
const initialState: LoginState = {
  username: "",
  userMenu: null, 
  loading: false,
  error: null,
  user: null
};
 
export const loginUser = createAsyncThunk(
  'login/loginUser',
  async ({ credentials, axiosInstance }: { credentials: LoginCredentials; axiosInstance: AxiosInstance }, { rejectWithValue }) => {
    try {
      const response = await login(axiosInstance, credentials);
     
      if (response.data.success) {
                return { 
                response,
                allowedMenuItems: [
            { id: 1, path: "/landing/dashboard", icon: "Dashboard", label: "Dashboard", tooltip: "Click here for the dashboard" },
            { id: 2, path: "/landing/projects", icon: "Projects", label: "Projects", tooltip: "Click here for the projects" },
            { id: 3, path: "/landing/clients", icon: "Clients", label: "Clients", tooltip: "Click here for the clients" },
            { id: 4, path: "/landing/questionnaire", icon: "Projects", label: "Questionnaire Admin", tooltip: "Click here for the questionnaire admin" },
            { id: 5, path: "/landing/users", icon: "Projects", label: "User Management", tooltip: "Click here for the User management" },
            { id: 6, path: "/landing/project-management", icon: "Projects", label: "Project Management", tooltip: "Click here for the Project management" },
          ],
        };
      } else {
        return rejectWithValue(response.data.message || "Invalid credentials");
      }
    } catch (error: unknown) {

      if (axios.isAxiosError(error)) {
        return rejectWithValue(error.response?.data?.message || 'Invalid username or password');
      }
      return rejectWithValue('Invalid username or password');
    }
  }
);
 
const loginSlice = createSlice({
  name: "login",
  initialState,
  reducers: { },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {

        state.loading = false;
        const {response,allowedMenuItems } = action.payload;
        console.log(response)
        state.userMenu = allowedMenuItems;
        state.user = response.data.authState.user;
        state.username = response.data.authState.user.email;
      })
      .addCase(loginUser.rejected, (state,action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});
 

export default loginSlice.reducer;