import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { Card, List, ListItem, ListItemText } from "@mui/material";
import styles from "../BuildQstnr.module.css";
import useBuildQstnr from "../useBuildQstnr";

const QstnrNoOfQstnList = () => {
  const questions = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  const { selectQstn } = useBuildQstnr();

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
            onClick={() => question._id && selectQstn(question._id)}
          >
            <ListItemText primary={`${index + 1}. ${question.text}`} />
          </ListItem>
        ))}
      </List>
    </Card>
  );
};

export default QstnrNoOfQstnList;
