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
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import axios, { AxiosError } from "axios";
import useAxios from "../../../../api/useAxios";
import { fetchQstnrQuestionsThunk } from "../../../../redux/qstnrQuestion";
import { evaluateQstnrQuestionThunk } from "../../../../redux/defineQstnrSlice";
import { Question } from "../../../../redux/qstnrQuestion";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import AccessTimeIcon from "@mui/icons-material/AccessTime";

const QstnPreview = () => {
  const dispatch = useDispatch<AppDispatch>();
  const questionList = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  const qstnrId = useSelector(
    (state: RootState) => state.defineQstnr.qstnr?.questionnaireId
  );
  console.log("questionList", qstnrId);
  const axiosInstance = useAxios();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedValue, setSelectedValue] = useState("");
  const [selectedValues, setSelectedValues] = useState<string[]>([]);
  const [textValue, setTextValue] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    if (qstnrId) {
      dispatch(
        fetchQstnrQuestionsThunk({ qstnrId: qstnrId as string, axiosInstance })
      );
    }
  }, [qstnrId, dispatch, axiosInstance]);

  // Update currentQuestion when questionList changes
  useEffect(() => {
    console.log("Fetched questionList in preview:", questionList);
    if (questionList && questionList.length > 0 && !currentQuestion) {
      setCurrentQuestion(questionList[0]);
      setCurrentIndex(0);
    }
  }, [questionList]); // Remove currentQuestion dependency to avoid infinite loop

  // Show loading state if no current question
  if (!currentQuestion) {
    return (
      <div className={styles.previewContainer}>
        <Card className={styles.previewCard}>
          <Typography variant="h4" sx={{ mb: 2 }}>
            {questionList && questionList.length > 0
              ? "Loading..."
              : "No questions available"}
          </Typography>
        </Card>
      </div>
    );
  }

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
      selectedResponse = selectedValue;
    } else if (currentQuestion.type === "multiple_choice") {
      selectedResponse = selectedValues;
    } else if (
      currentQuestion.type === "short_text" ||
      currentQuestion.type === "long_text"
    ) {
      selectedResponse = textValue;
    }

    try {
      const questionId = currentQuestion._id as string;
      const payload = {
        questionnaireId: qstnrId as string,
        currentQuestionId: currentQuestion._id,
        responses: { [questionId]: selectedResponse },
      };

      const data = await dispatch(
        evaluateQstnrQuestionThunk({
          payload,
          axiosInstance,
        })
      );

      let nextQuestion = null;
      if (data.payload?.data) {
        nextQuestion = data.payload.data;
      }
      if (!nextQuestion && currentQuestion.alwaysGoTo) {
        nextQuestion = questionList.find(
          (q) => q._id === currentQuestion.alwaysGoTo
        );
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
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      const newQuestion = questionList[newIndex];
      setCurrentIndex(newIndex);
      setCurrentQuestion(newQuestion);
    }
  };
  if (showWelcome) {
    return (
      <div className={styles.welcomeContainer}>
        {/* TOP BAR */}
        <div
          className={styles.previewTopBar}
          onClick={() => window.history.back()}
        >
          <ArrowBackIcon className={styles.arrowbck} />
          <span className={styles.previewTopBarText}>
            Go back to questionnaire builder
          </span>
        </div>

        {/* CENTER CARD */}
        <Card className={styles.welcomeCard}>
          <div className={styles.previewProgressHeader}></div>
          <Typography className={styles.welcomeTitle}>
            Welcome to the questionnaire!
          </Typography>

          <Typography className={styles.welcomeText}>
            All information provided in this questionnaire will remain strictly
            confidential and will be used solely to support the assessment and
            compliance process. Your responses help us accurately understand
            your environment and evaluate alignment with applicable security
            requirements. If you have any questions or need assistance while
            completing this questionnaire, please feel free to reach out.
          </Typography>

          <div className={styles.timeRow}>
            <AccessTimeIcon />
            <span>The questionnaire will take 30–40 minutes.</span>
          </div>

          <div
            className={styles.welcomeButton}
            onClick={() => setShowWelcome(false)}
          >
            Continue <ArrowForwardIcon className={styles.arrowbck} />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className={styles.previewContainer}>
      {/* BACK BUTTON */}
      <div
        className={styles.previewTopBar1}
        onClick={() => window.history.back()}
      >
        <ArrowBackIcon />
        <span className={styles.previewTopBarText}>
          Go back to questionnaire overview
        </span>
      </div>

      <div className={styles.cardWrapper}>
        <Card className={styles.previewCard}>
          <div className={styles.previewProgressHeader}></div>
          <Typography className={styles.questionTitle}>
            {currentIndex + 1}. {currentQuestion.text}
          </Typography>

          {currentQuestion.type === "single_choice" ? (
            <RadioGroup
              value={selectedValue}
              onChange={handleSingleChoiceChange}
            >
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
                      icon={<span className={styles.circleIcon} />}
                      checkedIcon={
                        <span className={styles.circleCheckedIcon} />
                      }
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
              className={styles.tentinput2}
            />
          ) : currentQuestion.type === "short_text" ||
            currentQuestion.type === "long_text" ? (
            <TextField
              multiline={currentQuestion.type === "long_text"}
              rows={currentQuestion.type === "long_text" ? 4 : 1}
              fullWidth
              placeholder="Type your answer here..."
              value={textValue}
              onChange={(e) => setTextValue(e.target.value)}
            />
          ) : null}

          <div className={styles.previewButtonContainer}>
            <div className={styles.navControls}>
              <div className={styles.navBox} onClick={handlePrevious}>
                <KeyboardArrowUpIcon fontSize="small" />
              </div>

              <div className={styles.navBox}>{currentIndex + 1}</div>

              <div className={styles.navBox} onClick={handleNext}>
                <KeyboardArrowDownIcon fontSize="small" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default QstnPreview;
