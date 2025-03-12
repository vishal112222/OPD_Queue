import { createSlice } from "@reduxjs/toolkit";

interface projectManagementState {
    isAddProjectModalOpen: boolean;
}

const initialState: projectManagementState = {
    isAddProjectModalOpen: false,
};

const newProjectModalSlice = createSlice({
    name: "addProjectmodal",
    initialState,
    reducers: {
        openAddNewProjectModal: (state) => {
            state.isAddProjectModalOpen = true;
          },
          closeAddNewProjectModal: (state) => {
            state.isAddProjectModalOpen = false;
          },
    },
});

export const { openAddNewProjectModal, closeAddNewProjectModal } = newProjectModalSlice.actions;
export default newProjectModalSlice.reducer;