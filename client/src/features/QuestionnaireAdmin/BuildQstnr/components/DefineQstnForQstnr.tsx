import {
  Box,
  Card,
  Typography,
  IconButton,
  Radio,
  TextField,
  Button,
} from "@mui/material";
import styles from "../BuildQstnr.module.css";
import { useEffect } from "react";
import { Add, Remove } from "@mui/icons-material";
import useBuildQstnr from "../useBuildQstnr";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../../redux/store";
import { updateQuestion } from "../../../../redux/qstnrQuestion";

const DefineQstnForQstnr = () => {
  const dispatch = useDispatch();

  const {
    question,
    options,
    setOptions,
    setQuestion,
    handleOptionChange,
    handleAddOption,
    handleRemoveOption,
    addQuestionInList,
  } = useBuildQstnr();

  const selectedQuestion = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion
  );

  const questionType = useSelector(
    (state: RootState) => state.qstnrQuestion.type
  );

  const updateQuestionInList = () => {
    if (selectedQuestion) {
      dispatch(
        updateQuestion({
          ...selectedQuestion,
          text: question,
          choices: options.map((option) => ({ _id: Date.now().toString(), value: option })),
        })
      );
    } else {
      console.error("No question selected for update.");
    }
  };

  useEffect(() => {
    if (selectedQuestion) {
      setQuestion(selectedQuestion.text || "");
      setOptions(selectedQuestion.choices?.map((choice) => choice.value) || []);
    } else {
      setQuestion("");
      setOptions([]);
    }
  }, [selectedQuestion]);

  return (
    <>
      {(questionType === "short_text" ||
        questionType === "long_text" ||
        selectedQuestion?.type === "short_text" ||
        selectedQuestion?.type === "long_text") && (
        <Card className={styles.questionCard}>
          <TextField
            value={question || selectedQuestion?.text || ""}
            onChange={(e) => setQuestion(e.target.value)}
            fullWidth
            variant="standard"
            InputProps={{ disableUnderline: true }}
            className={styles.questionInput}
          />
          <Typography
            variant="body2"
            color="textSecondary"
            className={styles.description}
          >
            Description (Optional)
          </Typography>
          <TextField
            fullWidth
            variant="standard"
            InputProps={{ disableUnderline: true }}
            className={styles.questionInput}
            disabled
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "10px",
            }}
          >
            <Button onClick={handleAddOption} className={styles.addOtherButton}>
              + Add "Other" option
            </Button>
            <Button
              onClick={
                selectedQuestion ? updateQuestionInList : addQuestionInList
              }
              className={styles.addSaveUpdateButton}
            >
              {selectedQuestion ? "Update" : "Save"}
            </Button>
          </div>
        </Card>
      )}

      {(questionType === "multiple_choice" ||
        questionType === "single_choice" ||
        selectedQuestion?.type === "multiple_choice" ||
        selectedQuestion?.type === "single_choice") && (
        <Card className={styles.questionCard}>
          <TextField
            value={question || selectedQuestion?.text || ""}
            onChange={(e) => setQuestion(e.target.value)}
            fullWidth
            variant="standard"
            InputProps={{ disableUnderline: true }}
            className={styles.questionInput}
          />

          <Typography
            variant="body2"
            color="textSecondary"
            className={styles.description}
          >
            Description (Optional)
          </Typography>

          {options.map((option, index) => (
            <Box key={index} className={styles.optionContainer}>
              <Box className={styles.optionInput}>
                <Radio disabled color="default" />
                <TextField
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  variant="standard"
                  fullWidth
                  InputProps={{ disableUnderline: true }}
                />
              </Box>
              <Box>
                <IconButton
                  onClick={() => handleRemoveOption(index)}
                  disabled={options.length <= 1}
                >
                  <Remove />
                </IconButton>
                <IconButton onClick={handleAddOption}>
                  <Add />
                </IconButton>
              </Box>
            </Box>
          ))}

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "10px",
            }}
          >
            <Button onClick={handleAddOption} className={styles.addOtherButton}>
              + Add "Other" option
            </Button>
            <Button
              onClick={
                selectedQuestion ? updateQuestionInList : addQuestionInList
              }
              className={styles.addSaveUpdateButton}
            >
              {selectedQuestion ? "Update" : "Save"}
            </Button>
          </div>
        </Card>
      )}

      {questionType === "file_type" ||
      selectedQuestion?.type === "file_type" ? (
        <Card className={styles.questionCard}>
          <TextField
            value={question || selectedQuestion?.text || ""}
            onChange={(e) => setQuestion(e.target.value)}
            fullWidth
            variant="standard"
            InputProps={{ disableUnderline: true }}
            className={styles.questionInput}
          />

          <Typography
            variant="body2"
            color="textSecondary"
            className={styles.description}
          >
            Description (Optional)
          </Typography>

          <input
            disabled
            type="file"
            onChange={(e) => {
              const file = e.target.files ? e.target.files[0] : null;
              if (file) {
                console.log("Selected file:", file);
              }
            }}
            style={{ marginTop: "10px" ,width:"100%"} }
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "10px",
            }}
          >
            <Button
              onClick={
                selectedQuestion ? updateQuestionInList : addQuestionInList
              }
              className={styles.addSaveUpdateButton}
            >
              {selectedQuestion ? "Update" : "Save"}
            </Button>
          </div>
        </Card>
      ) : null}
    </>
  );
};

export default DefineQstnForQstnr;
