import {
  Card,
  FormControlLabel,
  Checkbox,
  FormGroup,
  Typography,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";
import styles from "../BuildQstnr.module.css";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import {  useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import axios, { AxiosError } from "axios";
import useAxios from "../../../../api/useAxios";
import { fetchQstnrQuestionsThunk } from "../../../../redux/qstnrQuestion";
import { evaluateQstnrThunk } from "../../../../redux/defineQstnrSlice";
import { Question } from "../../../../redux/qstnrQuestion";

const QstnPreview = () => {
  const dispatch = useDispatch<AppDispatch>();
  const questionList = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  console.log("questionList", questionList);
  const qstnrId = useSelector(
    (state: RootState) => state.defineQstnr.qstnr?.questionnaireId
  );
  const axiosInstance = useAxios();

  useEffect(() => {
    if (qstnrId) {
      dispatch(fetchQstnrQuestionsThunk({ qstnrId: qstnrId as string, axiosInstance }));
    }
  }, [qstnrId, dispatch, axiosInstance]);
  
  useEffect(() => {
    console.log("Fetched questionList in preview:", questionList);
  }, [questionList]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(questionList[0]);
  const [selectedValue, setSelectedValue] = useState("");
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [textValue, setTextValue] = useState("");

  const handleSingleChoiceChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setSelectedValue(event.target.value);
  };

  const handleMultipleChoiceChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;
    setSelectedValues((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  const handleNext = async () => {
    if (!currentQuestion) return;

    let selectedResponse: string | string[] = "";

    if (currentQuestion.type === "single_choice") {
      // For single choice, send just the value
      selectedResponse = selectedValue;
    } else if (currentQuestion.type === "multiple_choice") {
      // For multiple choice, send array of values
      selectedResponse = selectedValues;
    } else if (
      currentQuestion.type === "short_text" ||
      currentQuestion.type === "long_text"
    ) {
      // For text questions, send the text value
      selectedResponse = textValue;
    }

    try {
      // First evaluate branching logic locally
      let nextQuestionId = currentQuestion.alwaysGoTo;

      if (
        currentQuestion.branchingLogic &&
        currentQuestion.branchingLogic.length > 0
      ) {
        console.log(
          "Evaluating branching rules:",
          JSON.stringify(currentQuestion.branchingLogic, null, 2)
        );

        // Each rule is evaluated independently (OR logic between rules)
        for (const rule of currentQuestion.branchingLogic) {
          console.log("\nEvaluating rule:", JSON.stringify(rule, null, 2));
          let allConditionsMet = true;

          // All conditions within a rule must be met (AND logic)
          for (const condition of rule.conditions) {
            console.log(
              "\nEvaluating condition:",
              JSON.stringify(condition, null, 2)
            );

            // Only evaluate conditions for the current question
            if (condition.questionId !== currentQuestion._id) {
              console.log("Condition is for a different question, skipping");
              continue;
            }

            const response =
              currentQuestion.type === "single_choice"
                ? selectedValue
                : currentQuestion.type === "multiple_choice"
                ? selectedValues
                : textValue;

            console.log("Current response:", response);

            // Handle MongoDB data structure where value is an array of objects
            const conditionValues = Array.isArray(condition.value)
              ? condition.value.map((v) =>
                  typeof v === "string" ? v : (v as { value: string }).value
                )
              : [
                  typeof condition.value === "string"
                    ? condition.value
                    : (condition.value as { value: string }).value,
                ];

            console.log("Condition values to check against:", conditionValues);

            let conditionMet = false;
            switch (condition.operator) {
              case "EQUALS":
                // For single choice, directly compare the values
                if (currentQuestion.type === "single_choice") {
                  conditionMet = response === conditionValues[0];
                  console.log(`EQUALS check for single choice:
                    Required value: ${JSON.stringify(conditionValues[0])}
                    Response value: ${JSON.stringify(response)}
                    Final result: ${conditionMet}`);
                } else {
                  // For multiple choice, check if response exactly matches all required values
                  conditionMet =
                    Array.isArray(response) &&
                    response.length === conditionValues.length &&
                    conditionValues.every((val) => response.includes(val)) &&
                    response.every((val) => conditionValues.includes(val));
                  console.log(`EQUALS check for multiple choice:
                    Required values: ${JSON.stringify(conditionValues)}
                    Response values: ${JSON.stringify(response)}
                    Lengths match? ${
                      Array.isArray(response) &&
                      response.length === conditionValues.length
                    }
                    All required values present? ${
                      Array.isArray(response) &&
                      conditionValues.every((val) => response.includes(val))
                    }
                    Only required values present? ${
                      Array.isArray(response) &&
                      response.every((val) => conditionValues.includes(val))
                    }
                    Final result: ${conditionMet}`);
                }
                break;
              case "CONTAINS_ANY":
                // For single choice, check if the selected value matches any condition value
                if (currentQuestion.type === "single_choice") {
                  conditionMet = conditionValues.includes(response as string);
                  console.log(`CONTAINS_ANY check for single choice:
                    Selected value: ${JSON.stringify(response)}
                    Condition values: ${JSON.stringify(conditionValues)}
                    Final result: ${conditionMet}`);
                } else {
                  // For multiple choice, check if any selected values match condition values
                  conditionMet =
                    Array.isArray(response) &&
                    response.some((r) => conditionValues.includes(r));
                  console.log(`CONTAINS_ANY check for multiple choice:
                    Selected values: ${JSON.stringify(response)}
                    Condition values: ${JSON.stringify(conditionValues)}
                    Final result: ${conditionMet}`);
                }
                break;
              case "CONTAINS_ALL":
                // For multiple choice, check if the response includes this specific value
                conditionMet =
                  Array.isArray(response) &&
                  response.includes(conditionValues[0]);
                console.log(`CONTAINS_ALL check for condition:
                  Looking for value: ${JSON.stringify(conditionValues[0])}
                  In response: ${JSON.stringify(response)}
                  Result: ${conditionMet}`);
                break;
              case "CONTAINS":
                // For text input, check if the text contains the condition value
                conditionMet =
                  typeof response === "string" &&
                  conditionValues.some((val) =>
                    (response as string).includes(val as string)
                  );
                break;
              case "NOT_EQUALS":
                // For text or single choice, check if the value doesn't match
                conditionMet = !conditionValues.some((val) => response === val);
                break;
              default:
                conditionMet = false;
            }

            console.log(
              `Condition met? ${conditionMet} (operator: ${
                condition.operator
              }, values: ${JSON.stringify(conditionValues)})`
            );

            if (!conditionMet) {
              allConditionsMet = false;
              console.log(
                `Rule failed because condition was not met: ${JSON.stringify(
                  condition
                )}`
              );
              break;
            }
          }

          if (allConditionsMet) {
            nextQuestionId = rule.next;
            console.log(
              "Rule matched! Setting next question ID to:",
              nextQuestionId
            );
            break;
          }
        }
      }

      const payload = {
        responses: { [currentQuestion._id as string]: selectedResponse },
        nextQuestionId,
      };
  
       const data = await dispatch(
          evaluateQstnrThunk({
            qstnrId: qstnrId as string,
            payload,
            axiosInstance,
          })
        );

      let nextQuestion = null;

      if (nextQuestionId) {
        nextQuestion = questionList.find((q) => q._id === nextQuestionId);
      }

      if (!nextQuestion && data.payload.data) {
        nextQuestion = data.payload.data;
      }

      if (nextQuestion) {
        setCurrentQuestion(nextQuestion as Question);

        const newIndex = questionList.findIndex(
          (q) => q._id === nextQuestion._id
        );
        setCurrentIndex(newIndex !== -1 ? newIndex : currentIndex + 1);

        setSelectedValue("");
        setSelectedValues([]);
        setTextValue("");
      } else {
        console.warn("No next question found.");
      }
    } catch (error: unknown) {
      console.error("Error submitting response:", error);
      if (axios.isAxiosError(error)) {
        const axiosError = error as AxiosError;
        console.error("Error response data:", axiosError.response?.data);
      }
    }
  };

const handlePrevious = () => {
  console.log("Previous clicked, currentIndex:", currentIndex);
  console.log("questionList", questionList);
  if (currentIndex > 0) {
    const newIndex = currentIndex - 1;
    const newQuestion = questionList[newIndex];
    console.log("questionList", questionList);
    console.log("newQuestion", newQuestion);
    console.log("Setting question to index", newIndex, newQuestion);
    setCurrentIndex(newIndex);
    setCurrentQuestion(newQuestion);
  }
};

  return (
    <div className={styles.previewContainer}>
      <Card className={styles.previewCard} key={currentQuestion._id}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          {currentQuestion.text}
        </Typography>

        {currentQuestion.type === "single_choice" ? (
          <RadioGroup value={selectedValue} onChange={handleSingleChoiceChange}>
            {currentQuestion.choices?.map((option) => (
              <FormControlLabel
                key={option._id}
                className={styles.previewOption}
                control={<Radio />}
                label={option.value}
                value={option.value}
              />
            ))}
          </RadioGroup>
        ) : currentQuestion.type === "multiple_choice" ? (
          <FormGroup>
            {currentQuestion.choices?.map((option) => (
              <FormControlLabel
                key={option._id}
                className={styles.previewOption}
                control={
                  <Checkbox
                    checked={selectedValues.includes(option.value)}
                    onChange={handleMultipleChoiceChange}
                  />
                }
                label={option.value}
                value={option.value}
              />
            ))}
          </FormGroup>
        ) : currentQuestion.type === "file_type" ? (
          <input
            type="file"
            onChange={(e) => {
              const file = e.target.files ? e.target.files[0] : null;
              if (file) {
                console.log("Selected file:", file);
              }
            }}
            style={{ marginTop: "10px", marginBottom: "10px" }}
          />
        ) : currentQuestion.type === "short_text" ||
          currentQuestion.type === "long_text" ? (
          <TextField
            multiline={currentQuestion.type === "long_text"}
            fullWidth
            id="outlined-basic"
            variant="outlined"
            sx={{ mb: 2 }}
            value={textValue}
            onChange={(e) => setTextValue(e.target.value)}
          />
        ) : null}

        <div className={styles.previewButtonContainer}>
          <PrimaryButton
            className={styles.previewSubmitButton}
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            Previous
          </PrimaryButton>
          <PrimaryButton
            className={styles.previewNextButton}
            onClick={handleNext}
          >
            Next
          </PrimaryButton>
        </div>
      </Card>
    </div>
  );
};

export default QstnPreview;
