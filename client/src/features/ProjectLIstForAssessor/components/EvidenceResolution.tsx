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
import { useRef, useState } from "react";
import { Question, Evidence, IdentifiedGap, ReviseQstnObject } from "../useAssessor";

interface EvidenceResolutionProps {
  question: Question;
  gap: IdentifiedGap;
  onPreviewEvidence: (evidenceName: string) => Promise<void>;
  onSubmitResolution: (resolution: string) => Promise<void>;
  loginUserName: string;
  handleUpload: (file: File) => Promise<void>;
  reviseQstnObject: ReviseQstnObject;
  
}


const EvidenceResolution: React.FC<EvidenceResolutionProps> = ({
  question,
  gap,
  onPreviewEvidence,
  onSubmitResolution,
  loginUserName,
  handleUpload  ,
  reviseQstnObject,
}) => {
  const [resolution, setResolution] = useState<string>("");
  console.log("filteredData////////////////////////", reviseQstnObject);
  const handleSubmitResolution = async () => {
    if (!resolution.trim()) {
      console.warn("Resolution comment is required");
      return;
    }    
    try {
      await onSubmitResolution(resolution);
      setResolution(""); 
    } catch (error) {
      console.error("Failed to submit resolution:", error);
    }
  };

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleBoxClick = () => {
    fileInputRef.current?.click(); // Triggers the hidden input
  };

  const handleFileChange = async(event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    // dispatch(setSelectedDeviceKey(/));
    if (file) {
     await handleUpload(file);
      console.log("Selected file:", file);
      // Add logic here: upload to server, preview, etc.
    }
  };

  return (
    <Box className={styles.container}>
      <Typography variant="h3" fontWeight="bold" className={styles.title}>
        {question?.text}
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
        {(gap.oldEvidence || []).map((ev: Evidence, idx: number) => (
          <Box className={styles.fileRow} key={idx}>
            <FileText size={20} className={styles.icon} />
            <Box className={styles.fileInfo}>
              <Typography>{ev.name}</Typography>
              <Typography variant="caption" color="error">
                Rejected
              </Typography>
            </Box>
            <Box className={styles.actionButtons}>
              <Button
                size="small"
                onClick={() => onPreviewEvidence(ev.name)}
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
        <Box className={styles.uploadBox} onClick={handleBoxClick}>
        <UploadCloud size={36} className={styles.uploadIcon} />
        <Typography variant="body2">
          Drop files here or click to upload
        </Typography>
        <Typography variant="caption">JPG, PNG (max 2MB)</Typography>
      </Box>

      {/* Hidden file input */}
      <input
        type="file"
        accept="image/jpeg,image/png"
        ref={fileInputRef}
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      </Paper>

      {/* Resolution Comment */}
      <Paper className={styles.section}>
        <Typography variant="subtitle1" fontWeight="medium">
          Resolution Comment
        </Typography>
        <Box className={styles.commentBox}>
          <Typography variant="body2" className={styles.userLabel}>
            {loginUserName} • You
          </Typography>
          <TextField
            multiline
            rows={4}
            fullWidth
            value={resolution}
            placeholder="Provide justification for the evidence and explain how this addresses the identified gap..."
            onChange={(e) => setResolution(e.target.value)}
          />
        </Box>
        <Box textAlign="right" marginTop={1}>
          <Button 
            variant="contained" 
            onClick={handleSubmitResolution}
            disabled={!resolution.trim()}
          >
            Submit Resolution
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default EvidenceResolution;
