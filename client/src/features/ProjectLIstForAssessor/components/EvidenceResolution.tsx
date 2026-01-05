import styles from "./Styles/EvidenceResolution.module.css";
import { Alert, Typography, TextField, Box, Paper } from "@mui/material";
import { UploadCloud, FileText, ArrowRight } from "lucide-react";
import useAssessor, { Evidence, EvidenceResolutionProps } from "../useAssessor";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { X, ArrowLeft } from "lucide-react";
const EvidenceResolution: React.FC<EvidenceResolutionProps> = ({
  gap,
  onPreviewEvidence,
  onSubmitResolution,
  handleDownloadEvidence,
  loginUserName,
}) => {
  const {
    handleSave,
    resolution,
    setResolution,
    selectedFile,
    handleFileChange,
    isUploading,
    fileInputRef,
    handleBoxClick,
    navigate,
    removeSelectedFile,
  } = useAssessor();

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

  return (
    <>
      <Typography
        variant="h3"
        className={styles.myRemediation}
        onClick={() => navigate("/landing/AsssessorRevise")}
      >
        <ArrowLeft /> Back
      </Typography>
      <Typography
        variant="h3"
        fontWeight="bold"
        className={styles.questionTitle}
      >
        {gap.gapTitle}
      </Typography>
      <Box className={styles.container}>
        <Box className={styles.GapsDetails}>
          <Typography
            variant="h3"
            fontWeight="bold"
            className={styles.GapsDetailsTitle}
          >
            Gaps Details
          </Typography>
          <Box className={styles.alertBoxSection}>
            <Alert severity="error" className={styles.alertBox}>
              <Typography variant="subtitle2" fontWeight="bold">
                Evidence Insufficient
              </Typography>
              <Typography variant="body2">{gap.gapDesc}</Typography>
            </Alert>
          </Box>
        </Box>
        {/* Previously Uploaded Evidence */}
        <Paper className={styles.section}>
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            className={styles.PreviewUpload}
          >
            Previously Uploaded Evidence
          </Typography>
          {(gap.oldEvidence || []).map((ev: Evidence) => (
            <Box className={styles.fileRowoldEvidence} key={gap.gapId}>
              {/* File Icon */}
              <FileText className={styles.fileIcon} size={22} />

              <Box className={styles.fileMeta}>
                <Typography className={styles.fileName}>{ev.name}</Typography>

                <Typography className={styles.fileDetails}>
                  Uploaded {"2024-01-15"} • {"1.2 MB"}
                </Typography>

                <Box className={styles.actionsRow}>
                  <button
                    className={styles.actionLink}
                    onClick={() => onPreviewEvidence(ev.name)}
                  >
                    Preview
                  </button>

                  <button
                    className={styles.actionLink}
                    onClick={() => handleDownloadEvidence(ev.name)}
                  >
                    Download
                  </button>
                </Box>
              </Box>
            </Box>
          ))}
        </Paper>

        {/* Revise Evidence Upload */}
        <Paper className={styles.section}>
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            className={styles.Revise}
          >
            Revise Evidence
          </Typography>
          <Box className={styles.uploadBox} onClick={handleBoxClick}>
            <UploadCloud size={36} className={styles.uploadIcon} />
            <Typography variant="body2">
              Drop files here or click to upload
            </Typography>
            <Typography variant="caption">JPG, PNG (max 2MB)</Typography>
          </Box>

          {/* Show selected file name */}
          {selectedFile && (
            <Box className={styles.fileRow}>
              <FileText size={20} className={styles.icon} />

              <Box className={styles.fileInfo}>
                <Typography>{selectedFile.name}</Typography>
                <Typography variant="caption" color="primary">
                  Ready to upload
                </Typography>
              </Box>

              {/* DELETE ICON */}
              <X
                size={20}
                className={styles.deleteIcon}
                onClick={removeSelectedFile}
                style={{
                  cursor: "pointer",
                  marginLeft: "10px",
                  color: "#d32f2f",
                }}
              />
            </Box>
          )}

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
          <Typography
            variant="subtitle2"
            fontWeight="bold"
            className={styles.Revise}
          >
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
          <Box textAlign="right" className={styles.submitButton}>
            <PrimaryButton
              children="Submit Resolution"
              onClick={handleSubmitResolution}
              disabled={!resolution.trim()}
            ></PrimaryButton>
          </Box>
        </Paper>

        <PrimaryButton
          children="Save"
          onClick={() => handleSave(gap.gapId)}
          disabled={!selectedFile || isUploading}
          endIcon={<ArrowRight />}
        />
      </Box>
    </>
  );
};

export default EvidenceResolution;
