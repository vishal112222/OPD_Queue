import React, { useState } from "react";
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
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";

const Questionnaire = () => {
  const project = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
  const currentProject = project[0]?.scopingQSTRNRData ?? {};
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [financeExpanded, setFinanceExpanded] = useState(true);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);

  const handleAnswerChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSelectedAnswer(event.target.value);
  };

  const handleQuestionSelect = (index: number) => {
    setSelectedQuestionIndex(index);
    
    // Set the selected answer based on userResponse
    const question = currentProject?.questions?.[index];
    if (question?.userResponse) {
      if (Array.isArray(question.userResponse)) {
        // For multiple choice, take the first response or empty string
        setSelectedAnswer(question.userResponse[0] || "");
      } else {
        // For single response (string) - used for single_choice, long_text, short_text
        setSelectedAnswer(question.userResponse);
      }
    } else {
      setSelectedAnswer(""); // Reset if no userResponse
    }
  };

  const selectedQuestion = currentProject?.questions?.[selectedQuestionIndex];

  // Initialize selected answer when component mounts or when selectedQuestion changes
  React.useEffect(() => {
    if (selectedQuestion?.userResponse) {
      if (Array.isArray(selectedQuestion.userResponse)) {
        // For multiple choice, take the first response or empty string
        setSelectedAnswer(selectedQuestion.userResponse[0] || "");
      } else {
        // For single response (string) - used for single_choice, long_text, short_text
        setSelectedAnswer(selectedQuestion.userResponse);
      }
    } else {
      setSelectedAnswer("");
    }
  }, [selectedQuestion]);

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <Accordion
          expanded={financeExpanded}
          onChange={() => setFinanceExpanded(!financeExpanded)}
          className={styles.accordion}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            className={styles.accordionSummary}
          >
            <Tooltip title={currentProject?.title ?? ""} arrow>
              <Typography className={styles.sectionTitle}>
                {currentProject?.title ?? ""}
              </Typography>
            </Tooltip>
          </AccordionSummary>
          <AccordionDetails className={styles.accordionDetails}>
            <List className={styles.questionList}>
              {currentProject?.questions?.map((question, index) => (
                <ListItem
                  key={question._id}
                  className={`${styles.listItem} ${
                    index === selectedQuestionIndex ? styles.activeItem : ""
                  }`}
                  onClick={() => handleQuestionSelect(index)}
                >
                  <Typography className={styles.questionNumber}>
                    {index + 1}.
                  </Typography>
                  <ListItemText
                    primary={question.text}
                    className={styles.questionText}
                  />
                </ListItem>
              ))}
            </List>
          </AccordionDetails>
        </Accordion>
      </div>

      <div className={styles.mainContent}>
        <Box className={styles.questionContainer}>
          {selectedQuestion ? (
            <>
              <Typography variant="h6" className={styles.mainQuestion}>
                {selectedQuestionIndex + 1}. {selectedQuestion.text}
              </Typography>

              {selectedQuestion.type === "multiple_choice" && selectedQuestion.choices ? (
                <FormControl component="fieldset" className={styles.formControl}>
                  <RadioGroup
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    className={styles.radioGroup}
                  >
                    {selectedQuestion.choices.map((choice, index) => {
                      // Check if this choice matches the userResponse
                      const isChecked = selectedQuestion.userResponse 
                        ? Array.isArray(selectedQuestion.userResponse)
                          ? selectedQuestion.userResponse.some(response => 
                              response.toLowerCase().replace('.', '') === choice.value.toLowerCase()
                            )
                          : selectedQuestion.userResponse.toLowerCase().replace('.', '') === choice.value.toLowerCase()
                        : selectedAnswer === choice.value;

                      return (
                        <FormControlLabel
                          key={index}
                          value={choice.value}
                          control={<Radio className={styles.radio} checked={isChecked} />}
                          label={choice.value}
                          className={styles.radioOption}
                        />
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              ) : selectedQuestion.type === "single_choice" && selectedQuestion.choices ? (
                <FormControl component="fieldset" className={styles.formControl}>
                  <RadioGroup
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    className={styles.radioGroup}
                  >
                    {selectedQuestion.choices.map((choice, index) => {
                      const isChecked = selectedQuestion.userResponse 
                        ? selectedQuestion.userResponse.toLowerCase().replace('.', '') === choice.value.toLowerCase()
                        : selectedAnswer === choice.value;

                      return (
                        <FormControlLabel
                          key={index}
                          value={choice.value}
                          control={<Radio className={styles.radio} checked={isChecked} />}
                          label={choice.value}
                          className={styles.radioOption}
                        />
                      );
                    })}
                  </RadioGroup>
                </FormControl>
              ) : selectedQuestion.type === "long_text" ? (
                <FormControl component="fieldset" className={styles.formControl}>
                  <textarea 
                    className={styles.textarea} 
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    placeholder="Enter your detailed response..."
                    rows={6}
                  />
                </FormControl>
              ) : selectedQuestion.type === "short_text" ? (
                <FormControl component="fieldset" className={styles.formControl}>
                  <textarea 
                    className={styles.textarea} 
                    value={selectedAnswer}
                    onChange={handleAnswerChange}
                    placeholder="Enter your response..."
                    rows={2}
                  />
                </FormControl>
              ) : selectedQuestion.type === "file_upload" ? (
                <FormControl component="fieldset" className={styles.formControl}>
                  <input 
                    type="file" 
                    className={styles.fileInput}
                    multiple
                  />
                  {selectedQuestion.userResponse && (
                    <Typography className={styles.fileInfo}>
                      Previously uploaded: {selectedQuestion.userResponse}
                    </Typography>
                  )}
                </FormControl>
              ) : (
                <Typography className={styles.noChoices}>
                  This question type ({selectedQuestion.type}) is not supported yet.
                </Typography>
              )}
            </>
          ) : (
            <Typography className={styles.noQuestion}>
              Please select a question from the sidebar.
            </Typography>
          )}
        </Box>
      </div>
    </div>
  );
};

export default Questionnaire;