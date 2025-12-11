import { IconButton, Snackbar, Typography } from "@mui/material";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import styles from "../BuildQstnr.module.css";
import DefineQstnForQstnr from "./DefineQstnForQstnr";
import useBuildQstnr from "../useBuildQstnr";
import { useNavigate } from "react-router-dom";
import { useState, FC } from "react";
import { fetchQstnrQuestionsThunk, setPublishedStatus } from "../../../../redux/qstnrQuestion";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../../redux/store";
import { Pencil, Play } from "lucide-react";
import QstnrActionModal from "../../QstnrAdmin/components/QstnrActionModal";
import useAxios from "../../../../api/useAxios";

type QstnrHeaderProps = {
  handleEditClick: () => void;
};

const QstnrHeader: FC<QstnrHeaderProps> = ({ handleEditClick }) => {
  const { handlePublish, handleQstnDelete, handleQstnDuplicate } = useBuildQstnr();
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const axiosInstance = useAxios();
  const [modalType] = useState<"delete" | "duplicate" | null>(
    null
  );
   const qstnrId = useSelector(
    (state: RootState) => state.defineQstnr.qstnr?.questionnaireId
  );
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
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

  const handleConfirmAction = async () => {
    try {
      if (modalType === "delete") {
        await handleQstnDelete();
        setSnackbarMessage("Question deleted successfully");
      } else if (modalType === "duplicate") {
        await handleQstnDuplicate();
        setSnackbarMessage("Question duplicated successfully");
      }
      setModalOpen(false);
      setSnackbarOpen(true);
      dispatch(
        fetchQstnrQuestionsThunk({ qstnrId: qstnrId as string, axiosInstance })
      );
    } catch (error) {
      setSnackbarMessage(`Failed to ${modalType} question`);
      setSnackbarOpen(true);
      console.error(`Error performing ${modalType} action:`, error);
    }
  };

  return (
    <>
      <div className={styles.QstnrHeader}>
        <div className={styles.titleSection}>
          <div className={styles.pill}>
            <Typography className={styles.selectedQuestionnaireName}>{selectedQuestionnaireName}</Typography>
            <IconButton>
              <Pencil size={18} onClick={handleEditClick} />
            </IconButton>
          </div>
          <p  className={styles.selectedQuestionnaireDesc}>{selectedQuestionnaireDesc}</p>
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
      <QstnrActionModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onConfirm={handleConfirmAction}
        actionType={modalType ?? "delete"}
      />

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
