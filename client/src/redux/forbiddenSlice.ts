import { createSlice } from "@reduxjs/toolkit";

interface ForbiddenState {
  has403: boolean;
}

const initialState: ForbiddenState = {
  has403: false,
};

const forbiddenSlice = createSlice({
  name: "forbidden",
  initialState,
  reducers: {
    setForbidden: (state) => {
      state.has403 = true;
    },
    clearForbidden: (state) => {
      state.has403 = false;
    },
  },
});

export const { setForbidden, clearForbidden } = forbiddenSlice.actions;
export default forbiddenSlice.reducer;
