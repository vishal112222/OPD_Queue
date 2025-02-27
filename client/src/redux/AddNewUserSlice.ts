import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface UserManagementState {
    isAddUserModalOpen: boolean;
}

const initialState: UserManagementState = {
    isAddUserModalOpen: false,
};

const newUserModalSlice = createSlice({
    name: "usermodal",
    initialState,
    reducers: {
        openAddNewUserModal: (state) => {
            state.isAddUserModalOpen = true;
          },
          closeAddNewUserModal: (state) => {
            state.isAddUserModalOpen = false;
          },
        toggleAddUserModal: (state, action: PayloadAction<boolean>) => {
            state.isAddUserModalOpen = action.payload;
        },
    },
});

export const { toggleAddUserModal, openAddNewUserModal, closeAddNewUserModal } = newUserModalSlice.actions;
export default newUserModalSlice.reducer;
