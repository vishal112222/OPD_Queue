import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

interface PhaseState {
  selectedPhase: string;
}

const initialState: PhaseState = {
  selectedPhase: 'preScoping', 
};

const phaseSlice = createSlice({
  name: "phase",
  initialState,
  reducers: {
    setSelectedPhase: (state, action: PayloadAction<string>) => {
      state.selectedPhase = action.payload;
    },
  },
});

export const { setSelectedPhase } = phaseSlice.actions;
export const selectSelectedPhase = (state: RootState) => state.phase.selectedPhase;

export default phaseSlice.reducer;
