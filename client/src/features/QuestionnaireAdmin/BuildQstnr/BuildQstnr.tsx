import QstnrHeader from "./components/QstnrHeader";
import styles from "./BuildQstnr.module.css"; // Import external CSS
import AddQstnMenu from "./components/AddQstnMenu";
import QstnrNoOfQstnList from "./components/QstnrQstnList";
import QuestionSettings from "./components/QuestionSettings";
import { getQstnrQuestions } from "../../../api/qstnr";
import { useCallback, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addQuestion, clearQuestions } from "../../../redux/qstnrQuestion";
import { addQstnrId } from "../../../redux/qstnrSlice";
const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};
const BuildQstnr = () => {
  const query = useQuery();
  const dispatch = useDispatch();
  const questionnaireId = query.get("questionnaireId");
  if (questionnaireId) {
    dispatch(addQstnrId(questionnaireId));
  }
  
  const getQuestions = useCallback(async () => {
    try {
      if (!questionnaireId) return;
      dispatch(clearQuestions());
      const response = await getQstnrQuestions(questionnaireId);
      const updatedArray = response.questions
        .filter((obj: any) => obj.isDeleted === false)
        .map((obj: any, index: any) => ({
          ...obj,
          isSaved: true,
          id: index,
        }));
      updatedArray.forEach((obj: any) => {
        dispatch(addQuestion(obj));
      });
    } catch (error) {
      console.error("Error fetching questionnaire:", error);
    }
  }, [questionnaireId]);

  useEffect(() => {
    getQuestions();
  }, [getQuestions]);

  return (
    <div className={styles.buildQstnrContainer}>
      <div className={styles.addQstnMenu}>
        <AddQstnMenu />
        <QstnrNoOfQstnList />
      </div>
      <div className={styles.buildQstnrContent}>
        <QstnrHeader />
      </div>
      <QuestionSettings />
    </div>
  );
};

export default BuildQstnr;
