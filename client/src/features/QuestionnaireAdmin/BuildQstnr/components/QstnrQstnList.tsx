import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../../redux/store";
import { Card, List, ListItem, ListItemText } from "@mui/material";
import styles from "../BuildQstnr.module.css";
import { resetQuestionTypeValue, selectQuestion } from "../../../../redux/qstnrQuestion";

const QstnrNoOfQstnList = () => {
  const dispatch = useDispatch();
  const questions = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  const selectQstn = (_id: string) => {
    dispatch(selectQuestion(_id));
    dispatch(resetQuestionTypeValue());
  };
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
            className={styles.listItem}
            onClick={() => selectQstn(question._id)}
          >
            <ListItemText primary={`${index + 1}. ${question.text}`} />
          </ListItem>
        ))}
      </List>
    </Card>
  );
};

export default QstnrNoOfQstnList;
