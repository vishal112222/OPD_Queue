
// import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// interface Device {
//   id: string;
//   referenceName: string;
//   category: string;
//   questionnaire: string;
//   department: string;
//   primaryStakeholder: string;
//   ipAddress: string;
//   datePublished: string;
// }



// interface CreateDeviceState {
//   devices: Device[];
// }

// const initialState: CreateDeviceState = {
//   devices: [],
// };



// const createDeviceSlice = createSlice({
//   name: 'device',
//   initialState,
//   reducers: {
//     addDevice: (state, action: PayloadAction<Device>) => {
//       state.devices.push(action.payload);
//     },
//     deleteDevice: (state, action: PayloadAction<string>) => {
//       state.devices = state.devices.filter(device => device.id !== action.payload);
//     },
//   },
// });

// export const { addDevice, deleteDevice } = createDeviceSlice.actions;

// export default createDeviceSlice.reducer;




import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Device {
  id: string;
  referenceName: string;
  category: string;
  questionnaire: string;
  department: string;
  primaryStakeholder: string;
  ipAddress: string;
  datePublished: string;
}

interface CreateDeviceState {
  devices: Device[];
  filteredCategory: string; // 🔹 Store selected category
}

const initialState: CreateDeviceState = {
  devices: [],
  filteredCategory: "", // Default: Show all categories
};

const createDeviceSlice = createSlice({
  name: 'device',
  initialState,
  reducers: {
    addDevice: (state, action: PayloadAction<Device>) => {
      state.devices.push(action.payload);
    },
    deleteDevice: (state, action: PayloadAction<string>) => {
      state.devices = state.devices.filter(device => device.id !== action.payload);
    },
    setFilteredCategory: (state, action: PayloadAction<string>) => {
      state.filteredCategory = action.payload; // 🔹 Update selected category
    },
  },
});

export const { addDevice, deleteDevice, setFilteredCategory } = createDeviceSlice.actions;
export default createDeviceSlice.reducer;
