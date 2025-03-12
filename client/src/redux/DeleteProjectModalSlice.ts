import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  isDeleteModalOpen: false,
};

const modalSlice = createSlice({
  name: 'projectDeleteModal',
    initialState,
    reducers: {
        openDeleteModal: (state) => {
            state.isDeleteModalOpen = true;
        },
        closeDeleteModal: (state) => {
            state.isDeleteModalOpen = false;
        },
    },
});

export const { openDeleteModal, closeDeleteModal } = modalSlice.actions;
export default modalSlice.reducer;