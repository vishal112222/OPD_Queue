import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addQuestion, setSelectedValues, updateQuestion } from "../../../redux/qstnrQuestion";
import { RootState } from "../../../redux/store";
import axios from "axios";
import {
  clearSelectedQuestion,
  questionTypeValue,
  setSelectedNextQuestion,
  setSelectedOperation,
  setSelectedOperator,
  setSelectedValueAndIdOfOption,
} from "../../../redux/qstnrQuestion";

const useBuildQstnr = () => {
  const dispatch = useDispatch();
  const selectedQuestion = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion
  );
  const [question, setQuestion] = useState<string>("");
  const [options, setOptions] = useState<string[]>([""]);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [rules, setRules] = useState(selectedQuestion?.branchingLogic || []);
  const [rulesForFormBranching, setForFormBranching] = useState(
    selectedQuestion?.formBranchingLogic || []
  );
  const [ruleConditions, setRuleConditions] = useState([]);
  const [allRuleValues,setAllRuleValues] = useState([]);
  const [allFormRuleValues,setAllFormRuleValues] = useState([]);

console.log("rules", ruleConditions);
// console.log("Selected Question",selectedQuestion );

useEffect(() => {
  if (selectedQuestion?.branchingLogic && selectedQuestion.branchingLogic) {
    setAllRuleValues(selectedQuestion.branchingLogic);
    setAllFormRuleValues(selectedQuestion?.formBranchingLogic)
    setForFormBranching(selectedQuestion?.formBranchingLogic)
    setRules(selectedQuestion.branchingLogic);
    // setRuleConditions(selectedQuestion?.formBranchingLogic[0]?.conditions)
  } else {
    setRules([]);
    setAllFormRuleValues([]);
  }
}, [selectedQuestion, setRules,setForFormBranching]);
  const questionList = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  const questionType = useSelector(
    (state: RootState) => state.qstnrQuestion.type
  );

  const qstnrId = useSelector(
    (state: RootState) => state.qstnr.qstnr?.questionnaireId
  );
  const selectedOperator = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedOperator
  );
  const selectedNextQuestion = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedNextQuestion
  );
  const selectedOperation = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedOperation
  );
 const selectedValue = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedValue
  );
  const selectedValueId = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedValueId
  );
  const selectedValues = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedValues
  );
  const handleValueChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    if (selectedOperator === "EQUALS") {
    
      dispatch(setSelectedValues([value]));
    } else {
    
      dispatch(setSelectedValues(value));
    }
  
  };

 const handleOperatorChange = (event: { target: { value: string; }; }) => {
    dispatch(setSelectedOperator(event.target.value));
  };

  const handleNextQuestionChange = (event: { target: { value: string; }; }) => {
    dispatch(setSelectedNextQuestion(event.target.value));
  };

  const handleOperationChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    dispatch(setSelectedOperation(event.target.value));
  };
  const handleValueChangeSlice = (event: any) => {
    dispatch(setSelectedValueAndIdOfOption(event.target.value));
  };
  const handleMenuOpen = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleAlwaysGoToChange = (event:{ target: { value: string; };} ) => {
    const selectedQuestionId = event.target.value;
    if (selectedQuestion) {
      dispatch(
        updateQuestion({
          _id: selectedQuestion._id,
          alwaysGoTo: selectedQuestionId,
        })
      );
    }
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const addMenuValue = (questionType: string) => {
    dispatch(questionTypeValue(questionType));
    dispatch(clearSelectedQuestion());
    console.log(`Added question type: ${questionType}`);
    setAnchorEl(null);
  };

  const addQuestionInList = ()=>{
    if (question) {
      dispatch(
        addQuestion({
          questionnaireId: qstnrId,
          type: questionType,
          text: question,
          choices: questionType === "multiple_choice" || questionType === "single_choice" ? options.map((option) => ({ value: option })) : [],
        })
      );
    }
    setQuestion("");
    setOptions([""]);
    
  }
  const handlePublish =async () => {   
  const response = await axios.post( `http://localhost:4000/questions/save/${qstnrId}`,  questionList); 
    console.log("Publishing questionnaire:", response.data);
    
  };

  const handleOptionChange = (index: number, value: string) => {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  };

  const handleAddOption = () => {
    setOptions([...options, ""]);
  };

  const handleRemoveOption = (index: number) => {
    const updatedOptions = options.filter((_, i) => i !== index);
    setOptions(updatedOptions);
  };

  const addRule = () => {
    const preConditions = allRuleValues?.length > 0 ? allRuleValues[allRuleValues.length - 1]?.conditions || [] : [];
  
    const newRuleForForm = {
      operation: selectedOperation,
      conditions: [
        ...preConditions,  // Include existing conditions
        {
          choiceId: selectedValueId,
          operator: selectedOperator,
          value: selectedValues,
          logic: selectedOperation,
        },
      ],
      next: selectedNextQuestion,
    };

    const newRule = {
      operation: selectedOperation,
      conditions: [
        ...preConditions,  // Include existing conditions
        {
          questionId: selectedQuestion._id,
          operator: selectedOperator,
          value: selectedValues,
        },
      ],
      next: selectedNextQuestion,
      alwaysGoTo: selectedQuestion.alwaysGoTo,
    };

    if (allRuleValues.length === 0 && allFormRuleValues.length === 0) {
      setAllFormRuleValues([newRuleForForm]);
      setAllRuleValues([newRule]);
    } else {
      setAllRuleValues([...allRuleValues, newRule]);
      setAllFormRuleValues([...allFormRuleValues, newRuleForForm]);
    }
      
    dispatch(
      updateQuestion({
        _id: selectedQuestion._id,
        branchingLogic: [...allRuleValues, newRule],
        formBranchingLogic: [...allFormRuleValues, newRuleForForm],
      })
    );
  };
  
  const addMoreRule = () => {
    const newRule = {
      operation: "",
      conditions: [
        {
          questionId: "",
          operator: "",
          value: "",
        },
      ],
      next: "",
      alwaysGoTo: "",
    };
    setForFormBranching((prevRules) => [...prevRules, newRule]);
  };
  

  const addMoreConditions = ()=>{
    const addNewCondition =  {
      choiceId: "",
      operator: "",
      value: "",
      logic: "",
    }
    setRuleConditions((pre)=>[...pre,addNewCondition])
  }
  const removeRule = (index: number) => {
    const updatedFormRules = rulesForFormBranching.filter(
      (_, i) => i !== index
    );
    const updatedRules = rules.filter((_, i) => i !== index);
    setForFormBranching(updatedFormRules);
    setRules(updatedRules);
    dispatch(
      updateQuestion({
        _id: selectedQuestion._id,
        formBranchingLogic: updatedFormRules,
        branchingLogic: updatedRules,
      })
    );
  };
  return {
    setRules,
    setForFormBranching,
    rules,
    addRule,
    rulesForFormBranching,
    anchorEl,
    setAnchorEl,
    question,
    options,
    setOptions,
    questionType,
    setQuestion,
    questionList,
    selectedQuestion,
    handleOptionChange,
    handleAddOption,
    handleRemoveOption,
    handlePublish,
    addQuestionInList,
    handleMenuOpen,
    handleMenuClose,
    addMenuValue,
    handleOperatorChange,
    handleNextQuestionChange,
    handleOperationChange,
    handleValueChange,
    selectedOperator,
    selectedNextQuestion,
    selectedOperation,
    selectedValue,
    selectedValueId,
    handleAlwaysGoToChange,
    addMoreRule,
    handleValueChangeSlice,
    selectedValues,
    removeRule,
    addMoreConditions,
    ruleConditions
  };
};

export default useBuildQstnr;
