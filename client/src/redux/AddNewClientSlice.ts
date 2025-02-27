import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface clientManagementState {
    isAddClientModalOpen: boolean;
}

const initialState: clientManagementState = {
    isAddClientModalOpen: false,
};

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
});

export const { openAddNewClientModal, closeAddNewClientModal } = newClientModalSlice.actions;
export default newClientModalSlice.reducer;