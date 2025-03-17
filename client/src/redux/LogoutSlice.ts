import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLogoutModalOpen: false,
};

const logoutSlice = createSlice({
    name: "logout",
    initialState,
    reducers: {
        openLogoutModal: (state) => {
            state.isLogoutModalOpen = true;
        },
        closeLogoutModal: (state) => {
            state.isLogoutModalOpen = false;
        },
    },
});

export const { openLogoutModal, closeLogoutModal } = logoutSlice.actions;
export default logoutSlice.reducer;