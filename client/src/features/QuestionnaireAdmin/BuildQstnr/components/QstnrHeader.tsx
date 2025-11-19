import { IconButton, Snackbar, Typography } from "@mui/material";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import styles from "../BuildQstnr.module.css";
import DefineQstnForQstnr from "./DefineQstnForQstnr";
import useBuildQstnr from "../useBuildQstnr";
import { useNavigate } from "react-router-dom";
import { useState, FC } from "react";
import { setPublishedStatus } from "../../../../redux/qstnrQuestion";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import { Pencil, Play } from "lucide-react";

type QstnrHeaderProps = {
  handleEditClick: () => void;
};

const QstnrHeader: FC<QstnrHeaderProps> = ({ handleEditClick }) => {
  const { handlePublish } = useBuildQstnr();
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage] = useState("");
  const dispatch = useDispatch<AppDispatch>();

  const isPublished = useSelector(
    (state: RootState) => state.qstnrQuestion.isPublished
  );

  const selectedQuestionnaireName = useSelector(
    (state: RootState) => state.defineQstnr.selectedQuestionnaire
  );
  const selectedQuestionnaireDesc = useSelector(
    (state: RootState) => state.defineQstnr.description
  );

  const handlePublishAndUpdate = async () => {
    await handlePublish();
    dispatch(setPublishedStatus(true));
  };

  return (
    <>
      <div className={styles.QstnrHeader}>
        <div className={styles.titleSection}>
          <div className={styles.pill}>
            <Typography variant="h2">{selectedQuestionnaireName}</Typography>
            <IconButton>
              <Pencil onClick={handleEditClick} />
            </IconButton>
          </div>
          <p>{selectedQuestionnaireDesc}</p>
        </div>
        <div className={styles.headerActions}>
          <div
            className={styles.playIcon}
            onClick={() => {
              navigate("/landing/qstn-preview");
            }}
          >
            <Play />
          </div>
          <PrimaryButton
            onClick={handlePublishAndUpdate}
            className={`${styles.publishQstnbutton} ${
              isPublished ? styles.published : ""
            }`}
          >
            {isPublished ? "Published" : "Publish"}
          </PrimaryButton>
        </div>
      </div>

      <DefineQstnForQstnr />

      <Snackbar
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={() => setSnackbarOpen(false)}
        message={snackbarMessage}
      />
    </>
  );
};

export default QstnrHeader;
