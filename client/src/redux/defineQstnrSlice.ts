// store/defineQstnrSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface DefineQstnrState {
  title: string;
  description: string;
  
}

const initialState: DefineQstnrState = {
  title: "",
  description: "",

};

const defineQstnrSlice = createSlice({
  name: "defineQstnr",
  initialState,
  reducers: {
    setName: (state, action: PayloadAction<string>) => {
      state.title = action.payload;
    },
    setDescription: (state, action: PayloadAction<string>) => {
      state.description = action.payload;
    },
 
  },
});

export const { setName, setDescription } =
  defineQstnrSlice.actions;

export default defineQstnrSlice.reducer;
