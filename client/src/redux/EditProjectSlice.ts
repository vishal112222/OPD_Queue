import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isEditProjectModalOpen: false,
};

const editProjectSlice = createSlice({
    name: "editProject",
    initialState,
    reducers: {
        openEditProjectModal: (state) => {
            state.isEditProjectModalOpen = true;
        },
        closeEditProjectModal: (state) => {
            state.isEditProjectModalOpen = false;
        },
    },
});

export const { openEditProjectModal, closeEditProjectModal } = editProjectSlice.actions;
export default editProjectSlice.reducer;