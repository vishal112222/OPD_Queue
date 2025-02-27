import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Client {
    id: number;
    clientName: string;
    clientEmail: string;
    clientRole: string;
    clientStatus: string;
    clientDateJoined: string;
    clientLastLogin: string;
    clientPhone: string;
    clientAddress: string;
    clientDescription?: string;
}

interface ClientFilter {
    search: string;
    clientRole: string;
    clientStatus: string;
    currentPage: number;
    rowsPerPage: number;
    selectedRows: number[];
    viewMode: "list" | "grid";
    clients: Client[];
    editingClient: Client | null;
}

const initialState: ClientFilter = {
    search: "",
    clientRole: "",
    clientStatus: "",
    currentPage: 1,
    rowsPerPage: 5,
    selectedRows: [],
    viewMode: "list",
    clients: [
        { id: 1, clientName: "John Doe", clientEmail: "john@example.com", clientRole: "Admin", clientStatus: "Active", clientDateJoined: "2023-01-01", clientLastLogin: "2023-02-10", clientPhone: "1234567890", clientAddress: "123 Main St", clientDescription: "Lorem" },
        { id: 2, clientName: "Jane Smith", clientEmail: "Jane@example.com", clientRole: "User", clientStatus: "Inactive", clientDateJoined: "2023-03-15", clientLastLogin: "2023-04-05", clientPhone: "1234567890", clientAddress: "123 Main St", clientDescription: "Lorem" },
        { id: 3, clientName: "Alice Johnson", clientEmail: "Alice@example.com", clientRole: "Manager", clientStatus: "Active", clientDateJoined: "2022-06-20", clientLastLogin: "2022-08-12", clientPhone: "1234567890", clientAddress: "123 Main St", clientDescription: "Lorem" },
    ],
    editingClient: null,
};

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
        setClientRoleFilter: (state, action: PayloadAction<string>) => {
            state.clientRole = action.payload;
        },
        setClientStatusFilter: (state, action: PayloadAction<string>) => {
            state.clientStatus = action.payload;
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
            state.clientRole = "";
            state.clientStatus = "";
        },
        addClient: (state, action: PayloadAction<Client>) => {
            const newClient = { ...action.payload, id: state.clients.length + 1 };
            state.clients.push(newClient);
            console.log("State.Client:", newClient);
        },
        editClient: (state, action: PayloadAction<Client>) => {
            const index = state.clients.findIndex((client) => client.id === action.payload.id);
            if (index !== -1) {
                state.clients[index] = action.payload;
            }
        },
        setEditingClient: (state, action: PayloadAction<Client | null>) => {
            state.editingClient = action.payload;
        },
        deleteClient: (state, action: PayloadAction<number>) => {
            state.clients = state.clients.filter((client) => client.id !== action.payload);
        },
    },
});

// **🔹 Selector Function to Get Filtered Users**

export const selectFilteredClients = (state: { clientManagement: ClientFilter }) => {
    const { search, clientRole, clientStatus, currentPage, rowsPerPage, clients } = state.clientManagement;

    return clients.filter((client) => {
        return (
            client.clientName.toLowerCase().includes(search.toLowerCase()) &&
            (clientRole ? client.clientRole === clientRole : true) &&
            (clientStatus ? client.clientStatus === clientStatus : true)
        );
    })
};

export const {
    setViewMode,
    setSearchFilter,
    setClientRoleFilter,
    setClientStatusFilter,
    setCurrentPage,
    setRowsPerPage,
    setSelectedRows,
    resetFilters,
    addClient,
    editClient,
    setEditingClient,
    deleteClient,
} = clientManagementSlice.actions;

export default clientManagementSlice.reducer;