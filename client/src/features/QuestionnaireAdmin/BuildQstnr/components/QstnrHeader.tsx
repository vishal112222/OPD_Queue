import { Typography } from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import PlayCircleFilledIcon from "@mui/icons-material/PlayCircleFilled";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import styles from "../BuildQstnr.module.css";
import { Box, ButtonGroup } from "@mui/material";
import { Translate, ContentCopy, Delete } from "@mui/icons-material";
import DefineQstnForQstnr from "./DefineQstnForQstnr";
import useBuildQstnr from "../useBuildQstnr";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import axios from "axios";
const QstnrHeader = () => {
  const { handlePublish } = useBuildQstnr();
  const navigate = useNavigate();
  const selectedQuestion = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion
  );
  const qstnrId = useSelector(
    (state: RootState) => state.defineQstnr.qstnr?.questionnaireId
  );
  const deleteQstn = async () => {
    if (selectedQuestion) {
      
      const response = await axios.delete(
        `http://localhost:4000/questions/${qstnrId}/delete/${selectedQuestion._id}`
      );
      console.log("Deleting question with ID:", response.data);
    }
  };
  return (
    <>
      <div className={styles.QstnrHeader}>
        <div className={styles.titleSection}>
          <Typography variant="h2">Questionnaire Repository</Typography>
          <SettingsIcon className={styles.settingsIcon} />
        </div>

        <div className={styles.headerActions}>
          <PlayCircleFilledIcon
            className={styles.playIcon}
            onClick={() => {
              navigate("/landing/qstn-preview");
            }}
          />
          <PrimaryButton
            onClick={handlePublish}
            className={styles.publishQstnbutton}
          >
            Publish
          </PrimaryButton>
        </div>
      </div>

      <Box className={styles.buttonContainer}>
        <ButtonGroup className={styles.buttonGroup}>
          <PrimaryButton
            className={styles.StyleButtonGroup}
            startIcon={<Translate />}
            onClick={() => {}}
          >
            Translate
          </PrimaryButton>
          <PrimaryButton
            className={styles.StyleButtonGroup}
            startIcon={<ContentCopy />}
            onClick={() => {}}
          >
            Duplicate
          </PrimaryButton>
          <PrimaryButton
            className={styles.StyleButtonGroup}
            startIcon={<Delete />}
            onClick={deleteQstn}
          >
            Delete
          </PrimaryButton>
        </ButtonGroup>
      </Box>

      <DefineQstnForQstnr />
    </>
  );
};

export default QstnrHeader;
