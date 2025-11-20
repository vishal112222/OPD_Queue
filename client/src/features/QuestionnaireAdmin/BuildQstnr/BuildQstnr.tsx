import QstnrHeader from "./components/QstnrHeader";
import styles from "./BuildQstnr.module.css"; // Import external CSS
import AddQstnMenu from "./components/AddQstnMenu";
import QstnrNoOfQstnList from "./components/QstnrQstnList";
import QuestionSettings from "./components/QuestionSettings";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addQstnrId } from "../../../redux/defineQstnrSlice";
import DefineQstr from "../DefineQstnr/DefineQstnrs";
import { useState } from "react";
import {
  clearSelectedQuestion,
  resetQuestionTypeValue,
} from "../../../redux/qstnrQuestion";
import { RootState } from "../../../redux/store";
import useBuildQstnr from "./useBuildQstnr";
import { Snackbar } from "@mui/material";

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const BuildQstnr = () => {
  const query = useQuery();
  const dispatch = useDispatch();
  const questionnaireId = query.get("questionnaireId");
  const [open, setOpen] =  useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const { selectQstn } = useBuildQstnr();
  const isEditDirty = useSelector(
    (state: RootState) => state.defineQstnr.isEditDirty
  );
  const editHasSaved = useSelector(
    (state: RootState) => state.defineQstnr.editHasSaved
  );
  
  if (questionnaireId) {
    dispatch(addQstnrId(questionnaireId));
  }

  const handleEditClick = () => {
    // Clear any selected question so the inline questionnaire editor
    // doesn't appear below an open question card
    dispatch(clearSelectedQuestion());
    dispatch(resetQuestionTypeValue());
    setOpen((prev) => !prev);
  };

  const handleQuestionClick = (id: string) => {
    if (open) {
      if (isEditDirty) {
        setSnackbarMessage(
          "You have unsaved questionnaire changes. Please save them before editing questions."
        );
        setSnackbarOpen(true);
        return;
      } else {
        if (editHasSaved) {
          setSnackbarMessage("Questionnaire changes have been saved.");
        } else {
          setSnackbarMessage("No questionnaire changes to save.");
        }
        setSnackbarOpen(true);
        setOpen(false);
      }
    }

    selectQstn(id);
  };

  return (
    <div className={styles.buildQstnrContainer}>
      <div className={styles.addQstnMenu}>
        <AddQstnMenu />
        <QstnrNoOfQstnList onQuestionClick={handleQuestionClick} />
      </div>
      <div className={styles.buildQstnrContent}>
        <QstnrHeader handleEditClick={handleEditClick}/>

        {open && (
          <DefineQstr
            open={open}
            handleClose={() => setOpen(false)}
            mode="edit"
            questionnaireId={questionnaireId}
            variant="inline"
          />
        )}
      </div>
      <QuestionSettings />
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </div>
  );
};

export default BuildQstnr;
