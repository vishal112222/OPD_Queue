import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import  { AxiosInstance } from "axios";
import { getClients } from "../api/client";
export interface Client {
    clientId: number;
    clientName: string;
    onboardDate: string;
    lastUpdated: string;
    clientPOC: string;  
    status: string;
}
 
interface ClientFilter {
    search: string;
    // clientRole: string;
    status: string;
    currentPage: number;
    rowsPerPage: number;
    selectedRows: number[];
    viewMode: "list" | "grid";
    clients: Client[];
    editingClient: Client | null;
    loading: boolean;
    error: string | null;
}
 
const initialState: ClientFilter = {
    search: "",
    status: "",
    currentPage: 1,
    rowsPerPage: 5,
    selectedRows: [],
    viewMode: "list",
    clients: [
        {
            clientId: 1,
            clientName: "HDFC",
            onboardDate: "10 Jan 2024",
            lastUpdated: "20 Sep 2024",
            clientPOC: "Eshmeet Kaur",
            status: "Active",
        },
        {
            clientId: 2,
            clientName: "Axis Bank",
            onboardDate: "10 Jan 2024",
            lastUpdated: "20 Sep 2024",
            clientPOC: "Mayank Jain",
            status: "Active",
        },
        {
            clientId: 3,
            clientName: "Shoppers Stop",
            onboardDate: "10 Jan 2024",
            lastUpdated: "20 Sep 2024",
            clientPOC: "Shubham",
            status: "Inactive",
        },
        {
            clientId: 4,
            clientName: "ICICI Bank",
            onboardDate: "10 Jan 2024",
            lastUpdated: "20 Sep 2024",
            clientPOC: "Jatin Sharma",
            status: "Active",
        },
    ],
   
    editingClient: null,
    loading: false,
    error: null,
};
 
// Async thunk to fetch clients from the API
export const fetchClients = createAsyncThunk<Client[], AxiosInstance>(
    "clientManagement/fetchClients",
    async (axiosInstance, { rejectWithValue }) => {
      try {
        const response = await getClients(axiosInstance);
        console.log("API Response:", response);
        // Ensure we're returning an array
        return Array.isArray(response) ? response : [];
      } catch (error) {
        if (error instanceof Error) {
          return rejectWithValue(error.message);
        }
        return rejectWithValue('An unknown error occurred');
      }
    }
);
 
const clientManagementSlice = createSlice({
    name: "clientManagement",
    initialState,
    reducers: {
        setViewMode: (state, action: PayloadAction<"list" | "grid">) => {
            state.viewMode = action.payload;
        },
        setSearchFilter: (state, action: PayloadAction<string>) => {
            state.search = action.payload;
        },
        // setClientRoleFilter: (state, action: PayloadAction<string>) => {
        //     state.clientRole = action.payload;
        // },
        setClientStatusFilter: (state, action: PayloadAction<string>) => {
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
            // state.clientRole = "";
            state.status = "";
        },
        // addClient: (state, action: PayloadAction<Client>) => {
        //     const newClient = { ...action.payload, id: state.clients.length + 1 };
        //     state.clients.push(newClient);
        //     console.log("State.Client:", newClient);
        // },
        editClient: (state, action: PayloadAction<Client>) => {
            const index = state.clients.findIndex((client) => client.clientId === action.payload.clientId);
            if (index !== -1) {
                state.clients[index] = action.payload;
            }
        },
        setEditingClient: (state, action: PayloadAction<Client | null>) => {
            state.editingClient = action.payload;
        },
        deleteClient: (state, action: PayloadAction<number>) => {
            state.clients = state.clients.filter((client) => client.clientId !== action.payload);
            console.log("this is the payload received", action.payload);
            // console.log("these are the updated clients", state.clients.filter((client) => client.clientId !== action.payload));
        },

      

   

    },
    // extraReducers: (builder) => {
    //     builder
    //         .addCase(fetchClients.pending, (state) => {
    //             state.loading = true;
    //             state.error = null;
    //         })
    //         .addCase(fetchClients.fulfilled, (state, action) => {
    //             state.loading = false;
    //             state.clients = action.payload;
    //             state.error = null;
    //         })
    //         .addCase(fetchClients.rejected, (state, action) => {
    //             state.loading = false;
    //             state.error = action.payload as string;
    //         });
    // }
});
 
// **🔹 Selector Function to Get Filtered Users**
 
export const selectFilteredClients = (state: { clientManagement: ClientFilter }) => {
    const { search, status,  clients } = state.clientManagement;
 
    return clients.filter((client) => {
        return (
            client.clientName.toLowerCase().includes(search.toLowerCase()) &&
           
            (status ? client.status === status : true)
        );
    })

    
};
 
export const {
    setViewMode,
    setSearchFilter,
    // setClientRoleFilter,
    setClientStatusFilter,
    setCurrentPage,
    setRowsPerPage,
    setSelectedRows,
    resetFilters,
    // addClient,
    editClient,
    setEditingClient,
    deleteClient,
} = clientManagementSlice.actions;
 
export default clientManagementSlice.reducer;