import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface ConfirmationState {
  isOpenConfirmationModal: boolean;
  errorMessage: string | null;
}

const initialState: ConfirmationState = {
  isOpenConfirmationModal: false,
  errorMessage: null,
};

const confirmationSlice = createSlice({
  name: 'confirmation',
  initialState,
  reducers: {
    setOpenConfirmationModal: (state, action: PayloadAction<boolean>) => {
      state.isOpenConfirmationModal = action.payload;
    },
    setErrorMessage: (state, action: PayloadAction<string | null>) => {
      state.errorMessage = action.payload;
    },
  },
});

export const { setOpenConfirmationModal, setErrorMessage } = confirmationSlice.actions;

export default confirmationSlice.reducer;