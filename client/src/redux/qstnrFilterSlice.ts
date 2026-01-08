import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface QstnrFilters {
  page?: string;
  name?: string;
  industry?: string;
  industrySize?: string;
  compliance?: string;
  Phase?: string;
  status?: string;
  datePublished?: string;
  deviceType?: string;
  search?: string;
  loading?: boolean;
  error?: string | null;
}

interface FilterState {
  Phase: string;
  status: string;
  industry: string;
  industrySize: string;
  search: string;
  compliance: string;
  datePublished: string;
  viewMode: "list" | "grid";
  loading: boolean;
  error: string | null;
  sortOption: string;
}

const initialState: FilterState = {
  Phase: "",
  status: "",
  industry: "",
  industrySize: "",
  compliance: "",
  datePublished: "",
  viewMode: "list",
  search: "",
  loading: false,
  error: null,
  sortOption: "",
};

const qstnrFilterSlice = createSlice({
  name: "qstnrFilters",
  initialState,
  reducers: {
    // Generic filter setter
    setFilter: (
      state,
      action: PayloadAction<{
        key: keyof FilterState;
        value: FilterState[keyof FilterState];
      }>
    ) => {
      (state[action.payload.key] as FilterState[keyof FilterState]) =
        action.payload.value;
    },

    resetFilters: (state) => {
     
      state.search = "";
      state.sortOption = "";
      state.loading = false;
      state.error = null;
      state.datePublished = "";
      state.compliance = "";
      state.industry = "";
      state.industrySize = "";
      state.status = "";
      state.Phase = "";

    },

    setViewMode: (state, action: PayloadAction<"list" | "grid">) => {
      state.viewMode = action.payload;
    },

    // Dedicated search setter (optional but common)
    setSearchFilter: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },

    setSortOption: (state, action: PayloadAction<string>) => {
      state.sortOption = action.payload;
    },
  },
});

export const { setFilter, resetFilters, setViewMode, setSearchFilter, setSortOption } =
  qstnrFilterSlice.actions;

export default qstnrFilterSlice.reducer;
