"use client";

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  List,
  ListItem,
  ListItemText,
  Box,
  Tooltip,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import styles from "./Questionnaire.module.css";
import { useScopeDocument } from "../hooks/useScopeDocuments";

const Questionnaire = () => {
  const {
    selectedAnswer,
    selectedScopingIndex,
    selectedQuestionIndex,
    expandedAccordions,
    scopingDataArray,
    selectedQuestion,
    handleAnswerChange,
    handleAccordionToggle,
    handleQuestionSelect,
  } = useScopeDocument();

  // Truncate text to a maximum number of alphabetic characters (A-Z, a-z), preserving original spacing/punctuation
  // Stops once `maxAlphabets` letters have been included, then appends ellipsis.
  const truncateByAlphabetCount = (
    text: string | undefined,
    maxAlphabets = 15
  ) => {
    if (!text) return "";
    let count = 0;
    let i = 0;
    for (; i < text.length; i++) {
      const ch = text[i];
      if (/[A-Za-z]/.test(ch)) count++;
      if (count >= maxAlphabets) {
        i++; // include this character
        break;
      }
    }

    if (i >= text.length) return text;
    return text.slice(0, i) + "...";
  };

  // Helper functions to check if navigation is possible
  const canGoNext = () => {
    const currentScopingData = scopingDataArray[selectedScopingIndex];
    if (!currentScopingData?.questions) return false;

    // Check if there's a next question in current section
    if (selectedQuestionIndex < currentScopingData.questions.length - 1)
      return true;

    // Check if there's a next section with questions
    for (let i = selectedScopingIndex + 1; i < scopingDataArray.length; i++) {
      if ((scopingDataArray[i]?.questions ?? []).length > 0) return true;
    }

    return false;
  };

  const canGoPrevious = () => {
    if (selectedQuestionIndex > 0) return true;

    // Check if there's a previous section with questions
    for (let i = selectedScopingIndex - 1; i >= 0; i--) {
      if ((scopingDataArray[i]?.questions ?? []).length > 0) return true;
    }

    return false;
  };

  // Navigate to next question
  const handleNextQuestion = () => {
    const currentScopingData = scopingDataArray[selectedScopingIndex];

    // Try to go to next question in current section
    if (
      selectedQuestionIndex <
      (currentScopingData?.questions?.length ?? 0) - 1
    ) {
      handleQuestionSelect(selectedScopingIndex, selectedQuestionIndex + 1);
      return;
    }

    // Find next section with questions
    for (let i = selectedScopingIndex + 1; i < scopingDataArray.length; i++) {
      if ((scopingDataArray[i]?.questions ?? []).length > 0) {
        handleQuestionSelect(i, 0);
        return;
      }
    }
  };

  // Navigate to previous question
  const handlePreviousQuestion = () => {
    // Try to go to previous question in current section
    if (selectedQuestionIndex > 0) {
      handleQuestionSelect(selectedScopingIndex, selectedQuestionIndex - 1);
      return;
    }

    // Find previous section with questions
    for (let i = selectedScopingIndex - 1; i >= 0; i--) {
      if ((scopingDataArray[i]?.questions ?? []).length > 0) {
        const lastQuestionIndex =
          (scopingDataArray[i]?.questions ?? []).length - 1;
        handleQuestionSelect(i, lastQuestionIndex);
        return;
      }
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <div className={styles.accordionContainer}>
          {scopingDataArray.map((scopingData, scopingIndex) => (
            <Accordion
              key={scopingIndex}
              expanded={
                typeof expandedAccordions[scopingIndex] === "boolean"
                  ? expandedAccordions[scopingIndex]
                  : scopingIndex === 0
              }
              onChange={() => handleAccordionToggle(scopingIndex)}
              className={styles.accordion}
              TransitionProps={{ unmountOnExit: true }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                className={styles.accordionSummary}
              >
                <Tooltip
                  title={
                    scopingData?.title ?? `Scoping Data ${scopingIndex + 1}`
                  }
                  arrow
                >
                  <Typography className={styles.sectionTitle}>
                    {truncateByAlphabetCount(
                      scopingData?.title ?? `Scoping Data ${scopingIndex + 1}`,
                      18
                    )}
                  </Typography>
                </Tooltip>
              </AccordionSummary>
              <AccordionDetails className={styles.accordionDetails}>
                <List className={styles.questionList}>
                  {scopingData?.questions?.map((question, questionIndex) => (
                    <ListItem
                      key={question._id}
                      className={`${styles.listItem} ${
                        scopingIndex === selectedScopingIndex &&
                        questionIndex === selectedQuestionIndex
                          ? styles.activeItem
                          : ""
                      }`}
                      onClick={() =>
                        handleQuestionSelect(scopingIndex, questionIndex)
                      }
                    >
                      <Typography className={styles.questionNumber}>
                        {questionIndex + 1}.
                      </Typography>
                        <ListItemText
                          primary={truncateByAlphabetCount(question.text, 15)}
                          className={styles.questionText}
                        />
                    </ListItem>
                  ))}
                </List>
              </AccordionDetails>
            </Accordion>
          ))}
        </div>
      </div>

      <div className={styles.mainContent}>
        <Box className={styles.questionContainer}>
          {selectedQuestion ? (
            <>
              <Typography variant="h6" className={styles.mainQuestion}>
                {selectedQuestionIndex + 1}. {selectedQuestion.text}
              </Typography>

              {selectedQuestion.type === "multiple_choice" &&
              selectedQuestion.choices ? (
                <FormControl
                  component="fieldset"
                  className={styles.formControl}
                >
                  <RadioGroup
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    className={styles.radioGroup}
                  >
                    {selectedQuestion.choices.map((choice, index) => {
                      const isChecked = selectedQuestion.userResponse
                        ? Array.isArray(selectedQuestion.userResponse)
                          ? selectedQuestion.userResponse.some(
                              (response) =>
                                response.toLowerCase().replace(".", "") ===
                                choice.value.toLowerCase()
                            )
                          : selectedQuestion.userResponse
                              .toLowerCase()
                              .replace(".", "") === choice.value.toLowerCase()
                        : selectedAnswer === choice.value;

                      return (
                        <FormControlLabel
                          key={index}
                          value={choice.value}
                          control={
                            <Radio
                              className={styles.radio}
                              icon={<span className={styles.unchecked} />}
                              checkedIcon={<span className={styles.checked} />}
                              checked={isChecked}
                            />
                          }
                          label={choice.value}
                          className={styles.radioOption}
                        />
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              ) : selectedQuestion.type === "single_choice" &&
                selectedQuestion.choices ? (
                <FormControl
                  component="fieldset"
                  className={styles.formControl}
                >
                  <RadioGroup
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    className={styles.radioGroup}
                  >
                    {selectedQuestion.choices.map((choice, index) => {
                      const isChecked = selectedQuestion.userResponse
                        ? selectedQuestion.userResponse
                            .toLowerCase()
                            .replace(".", "") === choice.value.toLowerCase()
                        : selectedAnswer === choice.value;

                      return (
                        <FormControlLabel
                          key={index}
                          value={choice.value}
                          control={
                            <Radio
                              className={styles.radio}
                              checked={isChecked}
                            />
                          }
                          label={choice.value}
                          className={styles.radioOption}
                        />
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              ) : selectedQuestion.type === "long_text" ? (
                <FormControl
                  component="fieldset"
                  className={styles.formControl}
                >
                  <textarea
                    className={styles.textarea}
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    placeholder="Enter your detailed response..."
                    rows={6}
                  />
                </FormControl>
              ) : selectedQuestion.type === "short_text" ? (
                <FormControl
                  component="fieldset"
                  className={styles.formControl}
                >
                  <textarea
                    className={styles.textarea}
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    placeholder="Enter your response..."
                    rows={2}
                  />
                </FormControl>
              ) : selectedQuestion.type === "file_upload" ? (
                <FormControl
                  component="fieldset"
                  className={styles.formControl}
                >
                  <input type="file" className={styles.fileInput} multiple />
                  {selectedQuestion.userResponse && (
                    <Typography className={styles.fileInfo}>
                      Previously uploaded: {selectedQuestion.userResponse}
                    </Typography>
                  )}
                </FormControl>
              ) : (
                <Typography className={styles.noChoices}>
                  This question type ({selectedQuestion.type}) is not supported
                  yet.
                </Typography>
              )}
            </>
          ) : (
            <Typography className={styles.noQuestion}>
              Please select a question from the sidebar.
            </Typography>
          )}
        </Box>

        {/* Navigation Controls - Bottom Right */}
        {selectedQuestion && (
          <div className={styles.navigationControls}>
            <button
              className={styles.navButton}
              onClick={handleNextQuestion}
              disabled={!canGoNext()}
              title="Next Question"
            >
              <span className={styles.navArrow}>
                {" "}
                <svg
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.5 6.5L6 2L1.5 6.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
            <div className={styles.questionCounter}>
              {selectedQuestionIndex + 1}
            </div>
            <button
              className={styles.navButton}
              onClick={handlePreviousQuestion}
              disabled={!canGoPrevious()}
              title="Previous Question"
            >
              <span className={styles.navArrow}>
                <svg
                  width="12"
                  height="8"
                  viewBox="0 0 12 8"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M1.5 1.5L6 6L10.5 1.5"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
export default Questionnaire;
