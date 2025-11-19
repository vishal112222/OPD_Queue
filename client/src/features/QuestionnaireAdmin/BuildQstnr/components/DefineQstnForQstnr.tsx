import {
  Box,
  Card,
  Typography,
  IconButton,
  Radio,
  TextField,
  Button,
  Modal,
} from "@mui/material";
import styles from "../BuildQstnr.module.css";
import { useEffect, useState, useRef, ChangeEvent } from "react";
import { Add, Remove } from "@mui/icons-material";
import useBuildQstnr from "../useBuildQstnr";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import { RootState, useAppSelector } from "../../../../redux/store";
import FeedbackSnackbar from "../../../../common/ui/FeedbackSnackbar";
import { closeUploadModal, setErrorMessage } from "../../../../redux/qstnrQuestion";
import { showSnackbar } from "../../../../redux/userManagementSlice";
import useAxios from "../../../../api/useAxios";
import { getQuestSignedUploadUrl, getSignedUrlQuest } from "../../../../api/qstnr";

const DefineQstnForQstnr = () => {
  const {
    question,
    options,
    setOptions,
    setQuestion,
    handleOptionChange,
    handleAddOption,
    handleRemoveOption,
    addQuestionInList,
    updateQuestionInList,
    setUploadImageKey,
    uploadImageKey,
  } = useBuildQstnr();

  const dispatch = useDispatch();
  const { phase } = useAppSelector((state: RootState) => state.defineQstnr);
  const { newQuestion } = useAppSelector((state: RootState) => state.qstnrQuestion);
  const ErrorMessage = useAppSelector(
    (state: RootState) => state.qstnrQuestion.ErrorMessage
  );
  const questionType = useSelector(
    (state: RootState) => state.qstnrQuestion.type
  );
  const selectedQuestion = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion
  );
  const isUploadModalOpen = useSelector(
    (state: RootState) => state.qstnrQuestion.isUploadModalOpen
  );

  const axiosInstance = useAxios();
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState<boolean>(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  useEffect(() => {
    if (newQuestion) {
      setQuestion("");
      setOptions([]);
    }
  }, [newQuestion, setQuestion, setOptions]);

  useEffect(() => {
    if (selectedQuestion) {
      setQuestion(selectedQuestion.text || "");
      setOptions(selectedQuestion.choices?.map((c) => c.value) || []);
    }
  }, [selectedQuestion, setOptions, setQuestion]);

  useEffect(() => {
    if (uploadImageKey && selectedQuestion) {
      updateQuestionInList();
      setUploadImageKey(null);
    }
  }, [uploadImageKey]);

  useEffect(() => {
    const fetchSignedUrl = async () => {
      if (selectedQuestion?.imageKey) {
        try {
          const response = await getSignedUrlQuest(axiosInstance, selectedQuestion.imageKey);
          setPreviewUrl(response.data);
        } catch {
          setPreviewUrl(null);
        }
      } else setPreviewUrl(null);
    };
    fetchSignedUrl();
  }, [selectedQuestion, selectedFile?.type]);

  useEffect(() => {
    if (ErrorMessage) {
      setOpen(true);
      const timer = setTimeout(() => {
        setOpen(false);
        dispatch(setErrorMessage(""));
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [ErrorMessage, dispatch]);

  const handleFileSelect = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) setSelectedFile(file);
  };

  const handleSave = async () => {
    if (!selectedFile) {
      dispatch(showSnackbar({ message: "Please select a file.", severity: "warning" }));
      return;
    }
    setIsUploading(true);
    try {
      const response = await getQuestSignedUploadUrl(axiosInstance, selectedFile.name, selectedFile.type);
      const signedUrl = response.data?.signedUrl;
      const uploadedUrl = response.data?.fileUrl;
      if (!signedUrl || !uploadedUrl) throw new Error("Signed URL missing.");

      setUploadImageKey(uploadedUrl);
      setPreviewUrl(signedUrl);

      const uploadResponse = await fetch(signedUrl, { method: "PUT", headers: { "Content-Type": selectedFile.type }, body: selectedFile });
      if (!uploadResponse.ok) throw new Error("S3 upload failed.");

      dispatch(showSnackbar({ message: "Uploaded successfully!", severity: "success" }));
      dispatch(closeUploadModal());
      setSelectedFile(null);
    } catch {
      dispatch(showSnackbar({ message: "Upload failed!", severity: "error" }));
    } finally {
      setIsUploading(false);
    }
  };

  const MediaPreview = ({ previewUrl, type }: { previewUrl: string | null; type: "image" | "video" }) => {
    if (!previewUrl) return null;
    return (
      <Box className={styles.mediaPreviewContainer}>
        {type === "image" ? (
          <img src={previewUrl} alt="Uploaded" className={styles.mediaPreviewImg} />
        ) : (
          <video src={previewUrl} controls className={styles.mediaPreviewVideo} />
        )}
      </Box>
    );
  };

  return (
    <>
      {/* Short / Long Text */}
      {(questionType === "short_text" || questionType === "long_text" || selectedQuestion?.type === "short_text" || selectedQuestion?.type === "long_text") && (
        <Card className={styles.questionCard}>
          <Box sx={{ display: "flex", gap: 3 }}>
            <Box sx={{ flex: 2 }}>
              <TextField value={question} onChange={(e) => setQuestion(e.target.value)} fullWidth variant="standard" InputProps={{ disableUnderline: true }} className={styles.questionInput} />
              <Typography variant="body2" className={styles.description}>Description (Optional)</Typography>
              <TextField fullWidth variant="standard" InputProps={{ disableUnderline: true }} className={styles.questionInput} disabled />
              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                <Button onClick={newQuestion ? addQuestionInList : updateQuestionInList} className={styles.addSaveUpdateButton}>{newQuestion ? "Save" : "Update"}</Button>
              </Box>
            </Box>
            <Box sx={{ flex: 1, maxWidth: "280px", display: "flex", alignItems: "flex-start" }}>
              <MediaPreview previewUrl={previewUrl} type={activeTab} />
            </Box>
          </Box>
        </Card>
      )}

      {/* Multiple / Single Choice */}
      {(questionType === "multiple_choice" || questionType === "single_choice" || selectedQuestion?.type === "multiple_choice" || selectedQuestion?.type === "single_choice") && (
        <Card className={styles.questionCard}>
          <Box sx={{ display: "flex", gap: 3 }}>
            <Box sx={{ flex: 2 }}>
              <TextField value={question} onChange={(e) => setQuestion(e.target.value)} fullWidth variant="standard" InputProps={{ disableUnderline: true }} className={styles.questionInput} />
              <Typography variant="body2" className={styles.description}>Description (Optional)</Typography>
              {options.map((option, index) => (
                <Box key={index} className={styles.optionContainer}>
                  <Box className={styles.optionInput}>
                    <Radio disabled color="default" />
                    <TextField value={option} onChange={(e) => handleOptionChange(index, e.target.value)} variant="standard" fullWidth InputProps={{ disableUnderline: true }} />
                  </Box>
                  <Box>
                    <IconButton onClick={() => handleRemoveOption(index)} disabled={options.length <= 1}><Remove /></IconButton>
                    <IconButton onClick={handleAddOption}><Add /></IconButton>
                  </Box>
                </Box>
              ))}
              <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
                <Button onClick={handleAddOption} className={styles.addOtherButton}>+ Add “Other” option</Button>
                <Button onClick={newQuestion ? addQuestionInList : updateQuestionInList} className={styles.addSaveUpdateButton}>{newQuestion ? "Save" : "Update"}</Button>
              </Box>
            </Box>
            <Box sx={{ flex: 1, maxWidth: "280px", display: "flex", alignItems: "flex-start" }}>
              <MediaPreview previewUrl={previewUrl} type={activeTab} />
            </Box>
          </Box>
        </Card>
      )}

      {/* File type */}
      {(questionType === "file_type" || selectedQuestion?.type === "file_type") && (
        <Card className={styles.questionCard}>
          <TextField value={question} onChange={(e) => setQuestion(e.target.value)} fullWidth variant="standard" InputProps={{ disableUnderline: true }} className={styles.questionInput} />
          <Typography variant="body2" className={styles.description}>Description (Optional)</Typography>
          <MediaPreview previewUrl={previewUrl} type={activeTab} />
          <input disabled type="file" style={{ marginTop: "10px", width: "100%" }} />
          <Box sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}>
            <Button onClick={newQuestion ? addQuestionInList : updateQuestionInList} className={styles.addSaveUpdateButton}>{newQuestion ? "Save" : "Update"}</Button>
          </Box>
        </Card>
      )}

      {/* Snackbar */}
      {(phase === "Assessment" && ErrorMessage) && (
        <FeedbackSnackbar open={open} message={ErrorMessage} severity="error" onClose={() => setOpen(false)} />
      )}

      {/* Upload Modal */}
      <Modal open={!!isUploadModalOpen} onClose={() => dispatch(closeUploadModal())}>
        <Box className={styles.modalBox}>
          <Box className={styles.modalHeader}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>{activeTab === "image" ? "Upload Image" : "Upload Video"}</Typography>
            <IconButton aria-label="close" onClick={() => dispatch(closeUploadModal())} sx={{ position: "absolute", right: 8, top: 8 }}><CloseIcon /></IconButton>
          </Box>
          <Box className={styles.modalTabs}>
            <Box className={`${styles.tab} ${activeTab === "image" ? styles.tabActive : ""}`} onClick={() => setActiveTab("image")}>Upload Image</Box>
            <Box className={`${styles.tab} ${activeTab === "video" ? styles.tabActive : ""}`} onClick={() => setActiveTab("video")}>Upload Video</Box>
          </Box>
          <Box className={styles.uploadBox} onClick={() => fileInputRef.current?.click()}>
            <Typography className={styles.uploadBoxIcon}>⬆</Typography>
            <Typography className={styles.uploadBoxText}>{selectedFile ? selectedFile.name : `Upload or Drop ${activeTab === "image" ? "Image" : "Video"}`}</Typography>
            <Typography className={styles.uploadBoxSubText}>{activeTab === "image" ? "JPG, PNG up to 2MB" : "MP4, MOV up to 10MB"}</Typography>
            <input type="file" ref={fileInputRef} hidden accept={activeTab === "image" ? "image/*" : "video/*"} onChange={handleFileSelect} />
          </Box>
          <Box className={styles.modalFooter}>
            <Button variant="contained" sx={{ background: "#DB1F42" }} onClick={handleSave} disabled={isUploading}>{isUploading ? "Uploading..." : "Save"}</Button>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default DefineQstnForQstnr;
