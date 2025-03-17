import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { RootState } from "./store";

interface PhaseState {
  selectedPhase: number;
}

const initialState: PhaseState = {
  selectedPhase: 1, // Default phase
};

const phaseSlice = createSlice({
  name: "phase",
  initialState,
  reducers: {
    setSelectedPhase: (state, action: PayloadAction<number>) => {
      state.selectedPhase = action.payload;
    },
  },
});

export const { setSelectedPhase } = phaseSlice.actions;
export const selectSelectedPhase = (state: RootState) => state.phase.selectedPhase;

export default phaseSlice.reducer;
