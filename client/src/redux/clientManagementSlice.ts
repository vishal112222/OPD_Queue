import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import  { AxiosInstance } from "axios";
import { getClients } from "../api/client";
export interface Client {
    clientId?: string | undefined;
    clientName: string, 
    status?: string;
    businessName:string,
    pocEmailId:string,
    demography:string,
    industry:string,
    businessEntity:string,
    entitySize:string,
    websiteLink:string,
    companyLogo:string,
    pocName:string,
    pocContactNumber:string,
    updateDtTime:string,
    createDtTime:string,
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
    clients: [],   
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
        editClient: (state, action: PayloadAction<Client>) => {
            const index = state.clients.findIndex((client) => client.clientId === action.payload.clientId);
            if (index !== -1) {
                state.clients[index] = action.payload;
            }
        },
        setEditingClient: (state, action: PayloadAction<Client | null>) => {
            state.editingClient = action.payload;
        },
        // deleteClient: (state, action: PayloadAction<number>) => {
        //     state.clients = state.clients.filter((client) => client.clientId !== action.payload);
        //     // console.log("these are the updated clients", state.clients.filter((client) => client.clientId !== action.payload));
        // },
   
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchClients.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchClients.fulfilled, (state, action) => {
                state.loading = false;
                state.clients = action.payload;
                state.error = null;
            })
            .addCase(fetchClients.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            });
    }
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
    // deleteClient,
} = clientManagementSlice.actions;
 
export default clientManagementSlice.reducer;