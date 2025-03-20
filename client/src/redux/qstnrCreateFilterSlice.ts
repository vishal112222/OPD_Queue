import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface FilterState {
  phase: string;
  industryType: string;
  industrySize: string;
  complianceType: string;
}

const initialState: FilterState = {
  phase: "",
  industryType: "",
  industrySize: "",
  complianceType: "",
 
};

const qstnrCreateFilterSlice = createSlice({
  name: "QstnrCreateFilters",
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<{ key: keyof FilterState; value: string }>) => {
      state[action.payload.key] = action.payload.value;
    },
    resetFilters: (state) => {
      Object.assign(state, initialState);
    },
    
  },
});

export const { setFilter, resetFilters } = qstnrCreateFilterSlice.actions;
export default qstnrCreateFilterSlice.reducer;
