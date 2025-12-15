import React, { useState } from "react";
import { Box, Typography } from "@mui/material";
import { useEvidenceUpload } from "./useEvidenceUpload";
import { useSelector } from "react-redux";
import {
  SelectedControlQuestions,
  selectCurrentQuestionIndex,
} from "../../../../../redux/assessmentSlice";
import styles from "./Evidence.module.css";
// import styles1 from "../../DeviceIdentification/DeviceIdentificationView.module.css";

const Evidence: React.FC = () => {
  const assessmentQuestions = useSelector(SelectedControlQuestions);
  const currentQuestionIndex = useSelector(selectCurrentQuestionIndex);
  const currentQuestion = assessmentQuestions[currentQuestionIndex];

  const {
    selectedDocument,
    documents,
    onFileChange,
    fileInputRef,
    fetchAndSetSignedUrlForDoc,
  } = useEvidenceUpload(currentQuestion?.qstnID);
  const [zoom, setZoom] = useState(1); // 1 = 100%

  const handleZoomIn = () => setZoom((prev) => Math.min(prev + 0.1, 3)); // max 300%
  const handleZoomOut = () => setZoom((prev) => Math.max(prev - 0.1, 0.2)); // min 20%
  const handleZoomSelect = (value: number) => setZoom(value / 100);

  return (
    <div className={styles.container}>
      {selectedDocument && (
        <Box className={styles.leftSection}>
          {documents?.map((doc, index) => {
            const isSelected = selectedDocument?.name === doc.name;
            const displayName = doc.name.replace(/\.[^/.]+$/, "");

            return (
              <div className={styles.docmentlist}>
                <Box
                  key={index}
                  onClick={() => fetchAndSetSignedUrlForDoc(doc)}
                  className={`${styles.documentRow} ${
                    isSelected ? styles.selectedDocumentRow : ""
                  }`}
                >
                  <Typography className={styles.questionIndex}>
                    {index + 1}.
                  </Typography>
                  <Typography
                    className={
                      isSelected
                        ? styles.responseTextSelected
                        : styles.responseText
                    }
                    title={displayName} // <-- Tooltip on hover
                  >
                    <span className={styles.ellipsis}>{displayName}</span>

                    <Typography
                      component="span"
                      className={`${styles.typeText} ${
                        isSelected
                          ? styles.responseTextSelected
                          : styles.responseText
                      }`}
                    >
                      ({doc.type})
                    </Typography>
                  </Typography>
                </Box>
              </div>
            );
          })}

          <Box mt={8}>
            <input
              type="file"
              ref={fileInputRef}
              onChange={onFileChange}
              style={{ display: "none" }}
            />
            <p
              className={styles.addDeviceButton}
              onClick={(e) => {
                e.preventDefault();
                fileInputRef.current?.click();
              }}
            >
              + Upload Document
            </p>
          </Box>
        </Box>
      )}

      <Box className={styles.rightSection}>
        <Box className={styles.previewBox}>
          {!selectedDocument ? (
            <Box className={styles.emptyPreview}>
              No asset reference selected
            </Box>
          ) : selectedDocument.type === "application/pdf" ? (
            <iframe
              src={`${selectedDocument.url}#zoom=${Math.round(zoom * 100)}`}
              className={styles.previewIframe}
            />
          ) : (
            <img
              src={selectedDocument.url}
              alt="Uploaded"
              className={styles.previewImage}
              style={{ transform: `scale(${zoom})` }}
            />
          )}
        </Box>
        <div className={styles.zoomControls}>
          <select
            value={Math.round(zoom * 100)}
            onChange={(e) => handleZoomSelect(Number(e.target.value))}
            className={styles.zoomDropdown}
          >
            {[20, 30, 50, 75, 100, 125, 150, 200, 300].map((v) => (
              <option key={v} value={v}>
                {v}%
              </option>
            ))}
          </select>

          <div className={styles.zoomButtons}>
            <button onClick={handleZoomOut}>–</button>
            <button onClick={handleZoomIn}>+</button>
          </div>
        </div>

      </Box>
    </div>
  );
};

export default Evidence;
