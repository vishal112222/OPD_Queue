import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { setCurrentQuestionIndex } from "../../../../../redux/assessmentSlice";
import { AssessmentQuestion } from "../../../../../features/AuditProjectFlow/phases/Assessment/useExpandPanel";
import styles from "./QuestionNavigator.module.css";

type QuestionNavigatorProps = {
  assessmentQuestions: AssessmentQuestion[];
};

const QuestionNavigator = ({ assessmentQuestions }: QuestionNavigatorProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const dispatch = useDispatch();

  const handlePrev = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      dispatch(setCurrentQuestionIndex(newIndex));
    }
  };

  const handleNext = () => {
    if (currentIndex < assessmentQuestions.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      dispatch(setCurrentQuestionIndex(newIndex));
    }
  };

  useEffect(() => {
    dispatch(setCurrentQuestionIndex(currentIndex));
  }, [currentIndex, dispatch]);

  const currentQuestion = assessmentQuestions[currentIndex];

  return (
    <Box className={styles.questionNavigatorContainer}>
      <Typography variant="subtitle1" fontWeight="bold">
        {currentIndex + 1}. {currentQuestion.qstnDesc}
      </Typography>

      <Typography className={styles.responseText}>
        {currentQuestion.response || "No response provided."}
      </Typography>

      {/* Bottom-right Navigation */}
      <div className={styles.navigationControls}>
        {/* PREVIOUS */}
        <button
          className={styles.navButton}
          onClick={handlePrev}
          disabled={currentIndex === 0}
        >
          <span className={styles.navArrow}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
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

        {/* NUMBER */}
        <div className={styles.questionCounter}>{currentIndex + 1}</div>

        {/* NEXT */}
        <button
          className={styles.navButton}
          onClick={handleNext}
          disabled={currentIndex === assessmentQuestions.length - 1}
        >
          <span className={styles.navArrow}>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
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
    </Box>
  );
};

export default QuestionNavigator;
