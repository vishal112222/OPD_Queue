import styles from "./Styles/EvidenceResolution.module.css";
import {
  Alert,
  Typography,
  Button,
  TextField,
  Box,
  Paper,
} from "@mui/material";
import { UploadCloud, FileText } from "lucide-react";
import useAssessor from "../useAssessor";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { getSignedUrlAPIForRead } from "../../../api/project";
import { useState } from "react";
import { submitResolutionComment } from "../../../api/AssetControl";

const EvidenceResolution = () => {
  const { axiosInstance, project,loginUser } =    useAssessor();

  const [resolution, setResolution] = useState<string>("");

 
  const selectedReviseQstnId = useSelector(
    (state: RootState) => state.projectManagement.selectedReviseQstnId
  );
  const setReviseQstnObject = useSelector(
    (state: RootState) => state.gapsRemediation.reviseQstnObject
  );

  console.log("setReviseQstnObject", setReviseQstnObject);
  const getGapWithMatchingQuestion = (data, selectedQuestionId: string) => {
    if (!data || !selectedQuestionId) return null;

    const matchedQuestion = data.matchedQuestions?.find(
      (q) => q._id === selectedQuestionId
    );

    if (!matchedQuestion) return null;

    const matchedGap = data.identifiedGaps?.find((gap) => {
      const allEvidences = [
        ...(gap.evidences || []),
        ...(gap.oldEvidence || []),
      ];
      return allEvidences.some((ev) => ev.questionId === selectedQuestionId);
    });

    if (!matchedGap) return null;

    return {
      question: matchedQuestion,
      gap: matchedGap,
    };
  };

  const filteredData = getGapWithMatchingQuestion(
    setReviseQstnObject,
    selectedReviseQstnId
  );
  const question = filteredData?.question;
  const gap = filteredData?.gap;

  if (!gap || !question) {
    return (
      <Typography>No data available for the selected question.</Typography>
    );
  }

   const handleSubmitresolution = async () => {
    const response = await submitResolutionComment(
      axiosInstance,
      project?.id as string,
     setReviseQstnObject?.controlNo ??"",
     selectedReviseQstnId,
     resolution
    );
    console.log(response);
  }
  return (
    <Box className={styles.container}>
      <Typography variant="h3" fontWeight="bold" className={styles.title}>
        {question.text}
      </Typography>
      {/* Gap Details */}
      <Alert severity="error" className={styles.alertBox}>
        <Typography variant="subtitle2" fontWeight="bold">
          Evidence Insufficient
        </Typography>
        <Typography variant="body2">{gap.gapDesc}</Typography>
      </Alert>

      {/* Previously Uploaded Evidence */}
      <Paper className={styles.section}>
        <Typography variant="subtitle1" fontWeight="medium">
          Previously Uploaded Evidence
        </Typography>
        {(gap.oldEvidence || []).map((ev, idx) => (
          <Box className={styles.fileRow} key={idx}>
            <FileText size={20} className={styles.icon} />
            <Box className={styles.fileInfo}>
              <Typography>{ev.name}</Typography>
              <Typography variant="caption" color="error">
                Rejected
              </Typography>
              {/* Optional: display size or date if available */}
            </Box>
            <Box className={styles.actionButtons}>
              <Button
                size="small"
                onClick={async () => {
                  try {
                    const url = await getSignedUrlAPIForRead(
                      axiosInstance,
                      project._id,
                      ev.name
                    );
                    console.log("url", url);
                    if (url) {
                      window.open(url.data, "_blank", "noopener,noreferrer");
                    }
                  } catch (err) {
                    console.error("Failed to fetch signed URL", err);
                  }
                }}
              >
                Preview
              </Button>
      
            </Box>
          </Box>
        ))}
      </Paper>

      {/* Revise Evidence Upload */}
      <Paper className={styles.section}>
        <Typography variant="subtitle1" fontWeight="medium">
          Revise Evidence
        </Typography>
        <Box className={styles.uploadBox}>
          <UploadCloud size={36} className={styles.uploadIcon} />
          <Typography variant="body2">
            Drop files here or click to upload
          </Typography>
          <Typography variant="caption">JPG, PNG (max 2MB)</Typography>
        </Box>
      </Paper>

      {/* Resolution Comment */}
      <Paper className={styles.section}>
        <Typography variant="subtitle1" fontWeight="medium">
          Resolution Comment
        </Typography>
        <Box className={styles.commentBox}>
          <Typography variant="body2" className={styles.userLabel}>
            {loginUser?.name} • You
          </Typography>
          <TextField
            multiline
            rows={4}
            fullWidth
            placeholder="Provide justification for the evidence and explain how this addresses the identified gap..."
            onChange={(e) => setResolution(e.target.value)}
          />
        </Box>
        <Box textAlign="right" marginTop={1}>
          <Button variant="contained" onClick={handleSubmitresolution}>Submit Resolution</Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default EvidenceResolution;
