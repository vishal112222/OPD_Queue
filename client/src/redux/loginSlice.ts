import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { login } from "../api/auth";
import axios, { AxiosInstance } from "axios";
 

export interface LoginResponseSuccess {
  response: {
    data: {
      success: boolean;
    };
  };
}
interface MenuItem {
  id: number;
  path: string;
  icon: string;
  label: string;
  tooltip: string;
}
 
interface User {
  email: string;
  password: string;
}
 
interface AuthState {
  user: { id: string; name: string; role: string } | null;
  allowedMenuItems: MenuItem[];
  isAuthenticated: boolean;
}
 
interface LoginState {
  username: string;
  password: string;
  message: string;
  showPassword: boolean;
  isAuthenticated: boolean;
  userMenu: MenuItem[] | null;
  user: User;
}
 
export interface LoginCredentials {
  userEmail: string;
  password: string;
}
 
const initialState: LoginState = {
  username: "",
  password: "",
  message: "",
  showPassword: false,
  isAuthenticated: false,
  userMenu: null,
  user: {
    email: "",
    password: "",
  },
};
 
export const loginUser = createAsyncThunk(
  'login/loginUser',
  async ({ credentials, axiosInstance }: { credentials: LoginCredentials; axiosInstance: AxiosInstance }, { rejectWithValue }) => {
    try {
      const response = await login(axiosInstance, credentials);
      if (response.data.success) {
        const {user} = response.data;
        console.log("response.data", response.data);
        // const menuItems = response.data.authState.menuItem || [];
                return { 
                  user,
                response,
          // allowedMenuItems: menuItems,
          allowedMenuItems: [
            { id: 1, path: "/landing/dashboard", icon: "Dashboard", label: "Dashboard", tooltip: "Click here for the dashboard" },
            { id: 2, path: "/landing/projects", icon: "Projects", label: "Projects", tooltip: "Click here for the projects" },
            { id: 3, path: "/landing/clients", icon: "Clients", label: "Clients", tooltip: "Click here for the clients" },
            { id: 4, path: "/landing/questionnaire", icon: "Projects", label: "Questionnaire Admin", tooltip: "Click here for the questionnaire admin" },
            { id: 5, path: "/landing/users", icon: "Projects", label: "User Management", tooltip: "Click here for the User management" },
            { id: 6, path: "/landing/project-management", icon: "Projects", label: "Project Management", tooltip: "Click here for the Project management" },
          ],
          isAuthenticated: true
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
  reducers: {
    setUsername: (state, action: PayloadAction<string>) => {
      state.username = action.payload;
    },
    setPassword: (state, action: PayloadAction<string>) => {
      state.password = action.payload;
    },
    setMessage: (state, action: PayloadAction<string>) => {
      state.message = action.payload;
    },
    togglePasswordVisibility: (state) => {
      state.showPassword = !state.showPassword;
    },
    loginSuccess: (state) => {
      state.isAuthenticated = true;
      state.userMenu = [
        { id: 1, path: "/dashboard", icon: "Dashboard", label: "Dashboard", tooltip: "Click here for the dashboard" },
        { id: 2, path: "/projects", icon: "Projects", label: "Projects", tooltip: "Click here for the projects" },
        { id: 3, path: "/clients", icon: "Clients", label: "Clients", tooltip: "Click here for the clients" },
      ];
    },
    resetLoginState: (state) => {
      state.username = "";
      state.password = "";
      state.message = "";
      state.showPassword = false;
      state.isAuthenticated = false;
      state.userMenu = null;
      state.user = {
        email: "",
        password: "",
      };
    },
    setLoginDetails: (state, action: PayloadAction<User>) => {
      const { email, password } = action.payload;
      console.log("action.payload", action.payload);
      state.user = {
        email,
        password,
      };
    },
 
    setAuthDetails: (state, action: PayloadAction<AuthState>) => {
      const { user, allowedMenuItems, isAuthenticated } = action.payload;
      console.log("action.payload", action.payload);
      state.user = {
        email: user?.id || "",
        password: user?.name || "",
      };
      state.username = user?.name || "";
      // state.message = "I AM ADMIN";
      state.showPassword = false;
      state.isAuthenticated = isAuthenticated;
      state.userMenu = allowedMenuItems;
      localStorage.setItem("menuItems", JSON.stringify(action.payload));
    },
 
    resetLoginDetails: (state) => {
      state.user = {
        email: "",
        password: "",
      };
    },
    updateLoginDetails: (state, action: PayloadAction<Partial<User>>) => {
      state.user = {
        ...state.user,
        ...action.payload,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.message = "";
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        const { user, allowedMenuItems, isAuthenticated } = action.payload;
        state.user = {
          email: user?.id || "",
          password: user?.name || "",
        };
        state.username = user?.name || "";
        state.showPassword = false;
        state.isAuthenticated = isAuthenticated;
        state.userMenu = allowedMenuItems;
        localStorage.setItem("menuItems", JSON.stringify(action.payload));
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.message = action.payload as string || "Login failed";
        state.isAuthenticated = false;
      });
  },
});
 
export const {
  setUsername,
  setPassword,
  setMessage,
  togglePasswordVisibility,
  loginSuccess,
  resetLoginState,
  setLoginDetails,
  setAuthDetails,
  resetLoginDetails,
  updateLoginDetails,
 
} = loginSlice.actions;
 
export const getLoginDetails = (state: { login: LoginState }) => state.login.user;
 
export default loginSlice.reducer;