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
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import axios from "axios";

const QstnPreview = () => {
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

    let selectedResponse: any = {};

    if (currentQuestion.type === "single_choice") {
      selectedResponse = {
        _id: currentQuestion.choices.find(
          (choice) => choice.value === selectedValue
        )?._id,
        value: selectedValue,
      };
    } else if (currentQuestion.type === "multiple_choice") {
      selectedResponse = selectedValues.map((val) => ({
        _id: currentQuestion.choices.find((choice) => choice.value === val)
          ?._id,
        value: val,
      }));
    }

    try {
      const response = await axios.post(
        `http://localhost:4000/questions/${currentQuestion._id}/evaluate/${qstnrId}`,
        { responses: { [currentQuestion._id]: selectedResponse.value } }
      );

      if (response.data.data) {
        setCurrentIndex(currentIndex + 1);
        setCurrentQuestion(response.data.data);
      }

      setSelectedValue("");
      setSelectedValues([]);
    } catch (error) {
      console.error("Error submitting response:", error);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setCurrentQuestion(questionList[currentIndex - 1]);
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
