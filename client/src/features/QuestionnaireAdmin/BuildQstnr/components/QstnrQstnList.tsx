import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { Card, List, ListItem, ListItemText } from "@mui/material";
import styles from "../BuildQstnr.module.css";
import useBuildQstnr from "../useBuildQstnr";
import { useEffect, useRef } from "react";
import { setNewQuestion } from "../../../../redux/qstnrQuestion";

const QstnrNoOfQstnList = () => {
  const questions = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  const selectedQuestionId = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion?._id
  );
  const { selectQstn } = useBuildQstnr();
  const dispatch = useDispatch();

  const effectHasRun = useRef(false);

  useEffect(() => {
    // Only run this effect once when questions are available
    if (!effectHasRun.current && questions.length > 0 && questions[0]._id) {
      console.log("Questions are available, selecting first question:", questions[0]._id);
      selectQstn(questions[0]._id);
      effectHasRun.current = true;
    } else if (!effectHasRun.current && questions.length === 0) {
      console.log("No questions available, setting newQuestion to false");
      dispatch(setNewQuestion(false));
      // We don't set selectionHasRun to true here, so it can run when questions become available
    }
  }, [questions, selectQstn, dispatch]); 

  return (
    <Card
      className={styles.listCard}
      elevation={0}
      style={{ boxShadow: "none" }}
    >
      <List>
        {questions.map((question, index) => (
          <ListItem
            key={question._id}
            className={styles.listItem }
            onClick={() => question._id && selectQstn(question._id)}
            style={
              question._id === selectedQuestionId
                ? { backgroundColor: "#e3f2fd" } // Light blue background for selected item
                : {}
            }
          >
            <ListItemText primary={`${index + 1}. ${question.text}`} />
          </ListItem>
        ))}
      </List>
    </Card>
  );
};

export default QstnrNoOfQstnList;