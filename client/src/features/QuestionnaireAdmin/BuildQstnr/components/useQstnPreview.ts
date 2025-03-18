import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { useState } from "react";
import axios from "axios";

const useQstnPreview = () => {
    const questionList = useSelector(
        (state: RootState) => state.qstnrQuestion.questions
      );
      const qstnrId = useSelector(
        (state: RootState) => state.qstnr.qstnr?.questionnaireId
      );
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

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCurrentQuestion(questionList[currentIndex - 1]);
    }
  };

  const handleNext = async () => {
    if (!currentQuestion) return;

    let selectedResponse: any = {};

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
              ? condition.value.map((v) => v.value || v)
              : [condition.value.value || condition.value];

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
                  conditionMet = conditionValues.includes(response);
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
                  conditionValues.some((val) => response.includes(val));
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
              break; // Exit condition loop if any condition is not met
            }
          }

          console.log(`All conditions met for rule? ${allConditionsMet}`);

          // If all conditions in this rule are met, use this rule's next question
          if (allConditionsMet) {
            nextQuestionId = rule.next;
            anyRuleMatched = true;
            console.log(
              "Rule matched! Setting next question ID to:",
              nextQuestionId
            );
            break; // Break here since we found our matching rule
          }
        }
      }

      const payload = {
        responses: { [currentQuestion._id]: selectedResponse },
        nextQuestionId,
      };

      // Send response to backend
      const response = await axios.post(
        `http://localhost:4000/questions/${currentQuestion._id}/evaluate/${qstnrId}`,
        payload
      );

      // Try to find the next question
      let nextQuestion = null;

      // First try to find by nextQuestionId if it exists
      if (nextQuestionId) {
        nextQuestion = questionList.find((q) => q._id === nextQuestionId);
      }

      // If no next question found by ID and we have response data, use that
      if (!nextQuestion && response.data.data) {
        nextQuestion = response.data.data;
      }

      // If we found a next question, update the state
      if (nextQuestion) {
        const newIndex = questionList.findIndex(
          (q) => q._id === nextQuestion._id
        );
        setCurrentQuestion(nextQuestion);
        setCurrentIndex(newIndex);
        setSelectedValue("");
        setSelectedValues([]);
        setTextValue("");
      } else {
        console.log("No next question found");
      }
    } catch (error: any) {
      console.error("Error submitting response:", error);
      if (error.response) {
        console.error("Error response data:", error.response.data);
        console.error("Error response status:", error.response.status);
        console.error("Error response headers:", error.response.headers);
      }
    }
  };
  return  {
    questionList,
    qstnrId,
    currentIndex,
    setCurrentIndex,
    currentQuestion,
    setCurrentQuestion,
    selectedValue,
    setSelectedValue,
    selectedValues,
    setSelectedValues,
    textValue,
    setTextValue,
    handleSingleChoiceChange,
    handleMultipleChoiceChange,
    handlePrevious,
    handleNext
  }
}

export default useQstnPreview