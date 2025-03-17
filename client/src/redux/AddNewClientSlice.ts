import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import useAxios from "../api/useAxios";
import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "http://localhost:8000", // Replace with your actual API base URL
  });

interface Client {
    // clientId: string;
    clientName: string;
    onboardDate: string;
    location: string;
    email: string;
    address: string;
    status: string;
}

interface clientManagementState {
    clients: Client[];
    isAddClientModalOpen: boolean;
    loading: boolean;
    error: string | null;
}

const initialState: clientManagementState = {
    clients: [],
    isAddClientModalOpen: false,
    loading: false,
    error: null,
};

interface AddClientResponse {
    success: boolean;
    client: Client;
}

export const addClient = createAsyncThunk<AddClientResponse, Client>(
    "/client/createclient",
    async (clientData, { rejectWithValue }) => {
        // const axiosInstance = useAxios();
        console.log("Making API request with data:", clientData);
        try {
            const response = await axiosInstance.post("/api/client/createclient", clientData,
                { withCredentials: true });
            console.log("Add Client API response:", response.data);
            return response.data;
        }
        catch (error: any) {
            return rejectWithValue(error.response?.data || "Something went wrong");
        }
    });

const newClientModalSlice = createSlice({
    name: "clientmodal",
    initialState,
    reducers: {
        openAddNewClientModal: (state) => {
            state.isAddClientModalOpen = true;
        },
        closeAddNewClientModal: (state) => {
            state.isAddClientModalOpen = false;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(addClient.pending, (state) => {
                state.loading = true;
                state.error = null;
                console.log("Inside the pending state");
            })
            .addCase(addClient.fulfilled, (state, action) => {
                state.loading = false;
                state.clients.push(action.payload.client);
                console.log("Inside the fulfilled state");
            })
            .addCase(addClient.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
                console.error("API Call Failed with error:", action.payload);  // Log the full error
                console.log("Error details:", action.error);
                console.log("Inside the rejected state");
            });
    },
});

export const { openAddNewClientModal, closeAddNewClientModal } = newClientModalSlice.actions;
export default newClientModalSlice.reducer;