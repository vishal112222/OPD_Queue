import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DeviceIdentificationState {
  activeTab: string;
  searchTerm: string;
  isModalOpen: boolean;
}

const initialState: DeviceIdentificationState = {
  activeTab: "Device",
  searchTerm: "",
  isModalOpen: false,
};

const deviceIdentificationSlice = createSlice({
  name: "deviceIdentification",
  initialState,
  reducers: {
    setActiveTab: (state, action: PayloadAction<string>) => {
      state.activeTab = action.payload;
    },
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
    },
    setModalOpen: (state, action: PayloadAction<boolean>) => {
      state.isModalOpen = action.payload;
    },
  },
});

export const { setActiveTab, setSearchTerm, setModalOpen } = deviceIdentificationSlice.actions;

export const selectActiveTab = (state: any) => state.deviceIdentification.activeTab;
export const selectSearchTerm = (state: any) => state.deviceIdentification.searchTerm;
export const selectIsModalOpen = (state: any) => state.deviceIdentification.isModalOpen;

export default deviceIdentificationSlice.reducer;

