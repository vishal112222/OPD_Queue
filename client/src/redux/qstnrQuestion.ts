import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface Choice {
  value: string;
  _id: string;
}
interface BranchingCondition {
  questionId: string;
  operator: string;
  value: string;
}
interface BranchingLogic {
  operation: string;
  conditions: BranchingCondition[];
  next: string;
  alwaysGoto:string
}
interface FormBranchingCondition {
  ChoiceId: string;
  operator: string;
  value: string;
  logic: string
}
interface FormBranchingLogic {
  conditions: FormBranchingCondition[];
  next: string;
}
interface Question {
  _id: string;
  questionnaireId: string;
  type: string;
  text: string;
  choices?: Choice[];
  requirements: null | string;
  subRequirements: null | string;
  subControl: null | string;
  isEditing: boolean;
  isDeleted: boolean;
  branchingLogic: BranchingLogic[];
  formBranchingLogic: FormBranchingLogic[];
  alwaysGoTo: null | string;
  setting: null | string;
}
interface BuildQstnrState {
  questions: Question[];
  type?: string;
  selectedQuestion: Question | null;
  selectedOperator?: string;
  selectedNextQuestion?: string
  selectedOperation?: string
  selectedValue?: string;
  selectedValueId?: string
  selectedValues: [];
}
const initialState: BuildQstnrState = {
  questions: [],
  type: "",
  selectedQuestion: null,
  selectedOperator: "", 
  selectedNextQuestion: "",
  selectedOperation: "",
  selectedValue: "",
  selectedValueId: "",
  selectedValues: [],
};

const QstnrQuestionSlice = createSlice({
  name: "buildQstnr",
  initialState,
  reducers: {
    addQuestion: (state, action: PayloadAction<Question>) => {
      state.questions.push(action.payload);
    },
    updateQuestion: (state, action: PayloadAction<{ 
      _id: string; 
      text?: string; 
      choices?: Choice[]; 
      alwaysGoTo?: string | null; 
      branchingLogic?: BranchingLogic[];
      formBranchingLogic?: FormBranchingLogic[];
      selectedOperator?: string;
      selectedNextQuestion?: string;
      selectedOperation?: string;
      selectedValue?: string;
      selectedValueId?: string;
    }>) => {

      const question = state.questions.find((q) => q._id === action.payload._id);
      if (question) {       
        if (action.payload.text !== undefined) question.text = action.payload.text;
        if (action.payload.choices !== undefined) question.choices = action.payload.choices;
        if (action.payload.alwaysGoTo !== undefined) question.alwaysGoTo = action.payload.alwaysGoTo;
        if (action.payload.branchingLogic !== undefined) question.branchingLogic = action.payload.branchingLogic;
        if (action.payload.formBranchingLogic !== undefined) question.formBranchingLogic = action.payload.formBranchingLogic;

        if (state.selectedQuestion?._id === action.payload._id) {
          if (action.payload.text !== undefined) state.selectedQuestion.text = action.payload.text;
          if (action.payload.choices !== undefined) state.selectedQuestion.choices = action.payload.choices;
          if (action.payload.alwaysGoTo !== undefined) state.selectedQuestion.alwaysGoTo = action.payload.alwaysGoTo;
          if (action.payload.branchingLogic !== undefined) state.selectedQuestion.branchingLogic = action.payload.branchingLogic;
          if (action.payload.formBranchingLogic !== undefined) state.selectedQuestion.formBranchingLogic = action.payload.formBranchingLogic;
        }
      }
    },
    setSelectedValues: (state, action: PayloadAction<string[]>) => {
        state.selectedValues = action.payload;
    },
    selectQuestion: (state, action: PayloadAction<string | null>) => {
      state.selectedQuestion = action.payload
        ? state.questions.find((q) => q._id === action.payload) || null
        : null;
    },
    clearSelectedQuestion: (state) => {
      state.selectedQuestion = null;
    },
    questionTypeValue: (state, action: PayloadAction<string>) => {
      state.type = action.payload;
    },
    resetQuestionTypeValue: (state) => {
      state.type = "";
    },
    setSelectedOperator: (state, action: PayloadAction<string>) => {
      state.selectedOperator = action.payload;
    },
    setSelectedNextQuestion: (state, action: PayloadAction<string>) => {
      state.selectedNextQuestion = action.payload;
    },
    setSelectedOperation: (state, action: PayloadAction<string>) => {
     state.selectedOperation = action.payload;
    },
    setSelectedValueAndIdOfOption: (state, action: PayloadAction<{ value: string; _id: string }>) => {
    state.selectedValue = action.payload.value;
    state.selectedValueId = action.payload._id;
    },
    clearQuestions: (state) => {
      state.questions = [];
      state.type = "";
      state.selectedQuestion = null;
    },
  },
});

export const { 
  addQuestion, 
  questionTypeValue, 
  clearQuestions, 
  updateQuestion, 
  selectQuestion, 
  clearSelectedQuestion, 
  resetQuestionTypeValue ,
  setSelectedOperator,
  setSelectedNextQuestion,
  setSelectedOperation,
  setSelectedValueAndIdOfOption,
  setSelectedValues
} = QstnrQuestionSlice.actions;

export default QstnrQuestionSlice.reducer;
