import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import { Card, List, ListItem, ListItemText } from "@mui/material";
import styles from "../BuildQstnr.module.css";
import useBuildQstnr from "../useBuildQstnr";
import { useEffect, useRef } from "react";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult
} from "@hello-pangea/dnd";
import {
  reorderQuestionsThunk,
  updateQuestionsOrder,
} from "../../../../redux/qstnrQuestion";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import useAxios from "../../../../api/useAxios";

const QstnrNoOfQstnList = () => {
  const questions = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );

  const selectedQuestionId = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion?._id
  );

  const { selectQstn } = useBuildQstnr();
  const axiosInstance = useAxios();
  const dispatch = useDispatch<AppDispatch>();

  const effectHasRun = useRef(false);

  useEffect(() => {
    if (!effectHasRun.current && questions.length > 0 && questions[0]._id) {
      selectQstn(questions[0]._id);
      effectHasRun.current = true;
    }
  }, [questions, selectQstn]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const newOrder = Array.from(questions);
    const [moved] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, moved); 
    dispatch(updateQuestionsOrder(newOrder));
    dispatch(
      reorderQuestionsThunk({
        questionnaireId: questions[0].questionnaireId,
        orderedQuestions: newOrder,
        axiosInstance,
      })
    );
  };

  return (
    <Card
      className={styles.listCard}
      elevation={0}
      style={{ boxShadow: "none" }}
    >
      <DragDropContext onDragEnd={handleDragEnd}>
        <Droppable droppableId="questionList">
          {(provided) => (
            <List ref={provided.innerRef} {...provided.droppableProps}>
              {questions.map((question, index) => (
                <Draggable
                  key={question._id!}
                  draggableId={question._id!}
                  index={index}
                >
                  {(provided, snapshot) => (
                    <ListItem
                      ref={provided.innerRef}
                      {...provided.draggableProps}
                      onClick={() => question._id && selectQstn(question._id)}
                      className={styles.listItem}
                      style={{
                        ...provided.draggableProps.style,
                        backgroundColor:
                          question._id === selectedQuestionId
                            ? "#e3f2fd"
                            : snapshot.isDragging
                            ? "#f5f5f5"
                            : "white",
                        borderRadius: 8,
                        marginBottom: 4,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        paddingRight: 10,
                      }}
                    >
                      <ListItemText
                        primary={`${index + 1}. ${question.text}`}
                      />

                      <span
                        {...provided.dragHandleProps}
                        style={{
                          cursor: "grab",
                          display: "flex",
                          alignItems: "center",
                          paddingLeft: 8,
                        }}
                      >
                        <DragIndicatorIcon fontSize="small" />
                      </span>
                    </ListItem>
                  )}
                </Draggable>
              ))}

              {provided.placeholder}
            </List>
          )}
        </Droppable>
      </DragDropContext>
    </Card>
  );
};

export default QstnrNoOfQstnList;
