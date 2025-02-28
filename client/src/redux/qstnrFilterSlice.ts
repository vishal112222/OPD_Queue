import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface FilterState {
  Phase: string;
  status: string;
  industry: string;
  industrySize: string;
  compliance: string;
  datePublished: string;
  viewMode: "list" | "grid";  
}

const initialState: FilterState = {
  Phase: "",
  status: "",
  industry: "",
  industrySize: "",
  compliance: "",
  datePublished: "",
  viewMode: "list", 
};

const qstnrFilterSlice = createSlice({
  name: "filters",
  initialState,
  reducers: {
    setFilter: (state, action: PayloadAction<{ key: keyof FilterState; value: string }>) => {
      state[action.payload.key] = action.payload.value;
    },
    resetFilters: (state) => {
      Object.assign(state, initialState);
    },
    setViewMode: (state, action: PayloadAction<"list" | "grid">) => {
      state.viewMode = action.payload;
    },
  },
});

export const { setFilter, resetFilters, setViewMode } = qstnrFilterSlice.actions;
export default qstnrFilterSlice.reducer;
