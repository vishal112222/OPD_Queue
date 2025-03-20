import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Qstnr {
  questionnaireId: string;
}

interface QstnrState {
  qstnr: Qstnr | null; 
}

const initialState: QstnrState = {
  qstnr: null, 
}
 
const QstnrSlice = createSlice({
  name: 'Qstnr',
  initialState,
  reducers: {
    addQstnrId: (state, action: PayloadAction<string>) => {
      state.qstnr = { questionnaireId: action.payload };
    },
  },
});

export const { addQstnrId } = QstnrSlice.actions;
export default QstnrSlice.reducer;
