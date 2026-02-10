import {
  Box,
  Card,
  Typography,
  IconButton,
  Radio,
  TextField,
  Button,
  Modal,
  Snackbar,
} from "@mui/material";
import styles from "../BuildQstnr.module.css";
import { useEffect, useState, useRef, ChangeEvent } from "react";
import { Add, Remove } from "@mui/icons-material";
import useBuildQstnr from "../useBuildQstnr";
import CloseIcon from "@mui/icons-material/Close";
import { useDispatch, useSelector } from "react-redux";
import {
  AppDispatch,
  RootState,
  useAppSelector,
} from "../../../../redux/store";
import FeedbackSnackbar from "../../../../common/ui/FeedbackSnackbar";
import {
  closeUploadModal,
  setErrorMessage,
} from "../../../../redux/qstnrQuestion";
import { showSnackbar } from "../../../../redux/userManagementSlice";
import useAxios from "../../../../api/useAxios";
import {
  getQuestSignedUploadUrl,
  getSignedUrlQuest,
} from "../../../../api/qstnr";
import { Copy, Trash2 } from "lucide-react";
import QstnrActionModal from "../../QstnrAdmin/components/QstnrActionModal";

import { fetchQstnrQuestionsThunk } from "../../../../redux/qstnrQuestion";
import PrimaryButton from "../../../../common/ui/PrimaryButton";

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
    handleQstnDelete,
    handleQstnDuplicate,
    setUploadImageKey,
    uploadImageKey,
  } = useBuildQstnr();

  const dispatch = useDispatch<AppDispatch>();
  const { phase } = useAppSelector((state: RootState) => state.defineQstnr);
  const { newQuestion } = useAppSelector(
    (state: RootState) => state.qstnrQuestion
  );
  const ErrorMessage = useAppSelector(
    (state: RootState) => state.qstnrQuestion.ErrorMessage
  );
  const questionType = useSelector(
    (state: RootState) => state.qstnrQuestion.type
  );
  const selectedQuestion = useSelector(
    (state: RootState) => state.qstnrQuestion.selectedQuestion
  );
  const questions = useSelector(
    (state: RootState) => state.qstnrQuestion.questions
  );
  const isUploadModalOpen = useSelector(
    (state: RootState) => state.qstnrQuestion.isUploadModalOpen
  );

  const selectedQuestionIndex = selectedQuestion
    ? questions.findIndex((q) => q._id === selectedQuestion._id)
    : -1;

  const currentQuestionNumber =
    selectedQuestion && selectedQuestionIndex >= 0
      ? selectedQuestionIndex + 1
      : questions.length + 1;

  const isCreatingNew = !!newQuestion && !selectedQuestion;

  const axiosInstance = useAxios();
  const [activeTab, setActiveTab] = useState<"image" | "video">("image");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [open, setOpen] = useState<boolean>(true);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const prevNewQuestionRef = useRef(newQuestion);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<"delete" | "duplicate" | null>(
    null
  );
  const qstnrId = useSelector(
    (state: RootState) => state.defineQstnr.qstnr?.questionnaireId
  );

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");

  const handleOpenModal = (type: "delete" | "duplicate") => {
    setModalType(type);
    setModalOpen(true);
  };

  // Clear fields when questionType changes, but only if newQuestion is true
  useEffect(() => {
    prevNewQuestionRef.current = newQuestion;

    if (newQuestion) {
      setQuestion("");
      // ensure there's at least one empty option for choice-type questions
      setOptions([""]);
    }
  }, [newQuestion, questionType, setQuestion, setOptions]);

  // Handle selected question changes
  useEffect(() => {
    if (selectedQuestion) {
      setQuestion(selectedQuestion.text || "");
      setOptions(selectedQuestion.choices?.map((choice) => choice.value) || []);
    }
  }, [selectedQuestion, setOptions, setQuestion]);

  // Update question when image is uploaded
  useEffect(() => {
    if (uploadImageKey && selectedQuestion) {
      updateQuestionInList();
      setUploadImageKey(null);
    }
  }, [
    uploadImageKey,
    selectedQuestion,
    updateQuestionInList,
    setUploadImageKey,
  ]);

  // Clear selected file when switching between questions
  useEffect(() => {
    setSelectedFile(null);
  }, [selectedQuestion]);

  // Fetch preview URL for existing images
  useEffect(() => {
    const fetchSignedUrl = async () => {
      if (selectedQuestion?.imageKey) {
        try {
          const response = await getSignedUrlQuest(
            axiosInstance,
            selectedQuestion.imageKey
          );
          setPreviewUrl(response.data);
        } catch {
          setPreviewUrl(null);
        }
      } else {
        setPreviewUrl(null);
      }
    };
    fetchSignedUrl();
  }, [selectedQuestion, selectedFile?.type, axiosInstance]);

  // Error message handling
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

const handleFileSelect = async (
  event: ChangeEvent<HTMLInputElement>
) => {
const file = event.target.files ? event.target.files[0] : null;
  if (!file) return;

  if (file.size === 0) {
    dispatch(showSnackbar({
      message: "File is empty",
      severity: "error",
    }));
    return;
  }

  if (activeTab === "image") {
    const allowedImageTypes = [
      "image/png",
      "image/jpeg",
    ];

    const maxImageSize = 2 * 1024 * 1024;

    if (!allowedImageTypes.includes(file.type)) {
      dispatch(showSnackbar({
        message: "Only JPG/PNG images allowed",
        severity: "warning",
      }));
      return;
    }

    if (file.size > maxImageSize) {
      dispatch(showSnackbar({
        message: "Image must be under 2MB",
        severity: "warning",
      }));
      return;
    }
  }

  if (activeTab === "video") {
    const allowedVideoTypes = [
      "video/mp4",
      "video/quicktime", 
    ];

    const maxVideoSize = 10 * 1024 * 1024;

    if (!allowedVideoTypes.includes(file.type)) {
      dispatch(showSnackbar({
        message: "Only MP4/MOV videos allowed",
        severity: "warning",
      }));
      return;
    }

    if (file.size > maxVideoSize) {
      dispatch(showSnackbar({
        message: "Video must be under 10MB",
        severity: "warning",
      }));
      return;
    }
  }

  if (file.type === "text/plain") {
    const text = await file.text();

    const scriptPattern =
      /<script|javascript:|onerror=|onload=/i;

    if (scriptPattern.test(text)) {
      dispatch(showSnackbar({
        message: "Script content detected — upload blocked",
        severity: "error",
      }));
      return;
    }
  }
  setSelectedFile(file);
};

  const handleSave = async () => {
    if (!selectedFile) {
      dispatch(
        showSnackbar({
          message: "Please select a file.",
          severity: "warning",
        })
      );
      return;
    }
    setIsUploading(true);
    try {
      const response = await getQuestSignedUploadUrl(
        axiosInstance,
        selectedFile.name,
        selectedFile.type
      );
      const signedUrl = response.data?.signedUrl;
      const uploadedUrl = response.data?.fileUrl;
      if (!signedUrl || !uploadedUrl) throw new Error("Signed URL missing.");

      setUploadImageKey(uploadedUrl);
      setPreviewUrl(signedUrl);

      const uploadResponse = await fetch(signedUrl, {
        method: "PUT",
        headers: { "Content-Type": selectedFile.type },
        body: selectedFile,
      });
      if (!uploadResponse.ok) throw new Error("S3 upload failed.");

      dispatch(
        showSnackbar({
          message: "Uploaded successfully!",
          severity: "success",
        })
      );
      dispatch(closeUploadModal());
      setSelectedFile(null);
    } catch {
      dispatch(
        showSnackbar({
          message: "Upload failed!",
          severity: "error",
        })
      );
    } finally {
      setIsUploading(false);
    }
  };

  const MediaPreview = ({
    previewUrl,
    type,
  }: {
    previewUrl: string | null;
    type: "image" | "video";
  }) => {
    if (!previewUrl) return null;
    return (
      <Box className={styles.mediaPreviewContainer}>
        {type === "image" ? (
          <img
            src={previewUrl}
            alt="Uploaded"
            className={styles.mediaPreviewImg}
          />
        ) : (
          <video
            src={previewUrl}
            controls
            className={styles.mediaPreviewVideo}
          />
        )}
      </Box>
    );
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
      if (qstnrId) {
        dispatch(
          fetchQstnrQuestionsThunk({
            qstnrId: qstnrId as string,
            axiosInstance,
          })
        );
      }
    } catch (error) {
      setSnackbarMessage(`Failed to ${modalType} question`);
      setSnackbarOpen(true);
      console.error(`Error performing ${modalType} action:`, error);
    }
  };

  return (
    <>
      {/* Short Text / Long Text */}
      {(questionType === "short_text" ||
        questionType === "long_text" ||
        selectedQuestion?.type === "short_text" ||
        selectedQuestion?.type === "long_text") && (
        <Card className={styles.questionCard}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
            gap={2}
          >
            <Box display="flex" alignItems="flex-start" gap={1} flex={1}>
              <Typography className={styles.questionNumber}>
                {currentQuestionNumber}.
              </Typography>

              <TextField
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                fullWidth
                multiline
                minRows={2}
                variant="standard"
                InputProps={{ disableUnderline: true }}
                className={styles.questionInput}
              />
            </Box>

            <div className={styles.questionActionPill}>
              <IconButton
                size="small"
                className={styles.questionActionIcon}
                onClick={() => handleOpenModal("duplicate")}
              >
                <Copy />
              </IconButton>
              <IconButton
                size="small"
                className={styles.questionActionIcon}
                onClick={() => handleOpenModal("delete")}
              >
                <Trash2 />
              </IconButton>
            </div>
          </Box>

          <Box sx={{ display: "flex", gap: 3 }}>
            <Box sx={{ flex: 2 }}>
              <TextField
                fullWidth
                variant="standard"
                InputProps={{ disableUnderline: true }}
                className={styles.questionInput}
                disabled
              />
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "10px",
                }}
              >
                <PrimaryButton
                  children={isCreatingNew ? "Save" : "Update"}
                  onClick={
                    isCreatingNew ? addQuestionInList : updateQuestionInList
                  }
                />
              </div>
            </Box>
            <Box
              sx={{
                flex: 1,
                maxWidth: "280px",
                display: "flex",
                alignItems: "flex-start",
              }}
            >
              <MediaPreview previewUrl={previewUrl} type={activeTab} />
            </Box>
          </Box>
        </Card>
      )}

      {/* Multiple Choice / Single Choice */}
      {(questionType === "multiple_choice" ||
        questionType === "single_choice" ||
        selectedQuestion?.type === "multiple_choice" ||
        selectedQuestion?.type === "single_choice") && (
        <Card className={styles.questionCard}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
            gap={2}
          >
            <Box display="flex" alignItems="flex-start" gap={1} flex={1}>
              <Typography className={styles.questionNumber}>
                {currentQuestionNumber}.
              </Typography>

              <TextField
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                fullWidth
                multiline
                minRows={2}
                variant="standard"
                InputProps={{ disableUnderline: true }}
                className={styles.questionInput}
              />
            </Box>

            <div className={styles.questionActionPill}>
              <IconButton
                size="small"
                className={styles.questionActionIcon}
                onClick={() => handleOpenModal("duplicate")}
              >
                <Copy />
              </IconButton>
              <IconButton
                size="small"
                className={styles.questionActionIcon}
                onClick={() => handleOpenModal("delete")}
              >
                <Trash2 />
              </IconButton>
            </div>
          </Box>

          <Box sx={{ display: "flex", gap: 3 }}>
            <Box sx={{ flex: 2 }}>
              {options.map((option, index) => (
                <Box key={index} className={styles.optionContainer}>
                  <Box className={styles.optionInput}>
                    <Radio disabled color="default" />
                    <TextField
                      value={option}
                      onChange={(e) =>
                        handleOptionChange(index, e.target.value)
                      }
                      variant="standard"
                      fullWidth
                      InputProps={{ disableUnderline: true }}
                      className={styles.smallInput}
                    />
                  </Box>
                  <Box>
                    <IconButton
                      onClick={() => handleRemoveOption(index)}
                      disabled={options.length <= 1}
                    >
                      <Remove />
                    </IconButton>
                    <IconButton onClick={handleAddOption}>
                      <Add />
                    </IconButton>
                  </Box>
                </Box>
              ))}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginTop: "10px",
                }}
              >
                <Button
                  onClick={handleAddOption}
                  className={styles.addOtherButton}
                >
                  + Add "Other" option
                </Button>
                <PrimaryButton
                  children={isCreatingNew ? "Save" : "Update"}
                  onClick={
                    isCreatingNew ? addQuestionInList : updateQuestionInList
                  }
                />
              </div>
            </Box>
            <Box
              sx={{
                flex: 1,
                maxWidth: "280px",
                display: "flex",
                alignItems: "flex-start",
              }}
            >
              <MediaPreview previewUrl={previewUrl} type={activeTab} />
            </Box>
          </Box>
        </Card>
      )}

      {/* File Type */}
      {(questionType === "file_type" ||
        selectedQuestion?.type === "file_type") && (
        <Card className={styles.questionCard}>
          <Box
            display="flex"
            alignItems="center"
            justifyContent="space-between"
            mb={1}
            gap={2}
          >
            <Box display="flex" alignItems="center" gap={1} flex={1}>
              <Typography className={styles.questionNumber}>
                {currentQuestionNumber}.
              </Typography>
              <TextField
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                fullWidth
                variant="standard"
                InputProps={{ disableUnderline: true }}
                className={styles.questionInput}
              />
            </Box>
            <div className={styles.questionActionPill}>
              <IconButton
                size="small"
                className={styles.questionActionIcon}
                onClick={() => handleOpenModal("duplicate")}
              >
                <Copy />
              </IconButton>
              <IconButton
                size="small"
                className={styles.questionActionIcon}
                onClick={() => handleOpenModal("delete")}
              >
                <Trash2 />
              </IconButton>
            </div>
          </Box>

          <MediaPreview previewUrl={previewUrl} type={activeTab} />
          <input
            disabled
            type="file"
            onChange={(e) => {
              const file = e.target.files ? e.target.files[0] : null;
              if (file) {
                console.log("Selected file:", file);
              }
            }}
            style={{ marginTop: "10px", width: "100%" }}
          />
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginTop: "10px",
            }}
          >
            <PrimaryButton
              children={isCreatingNew ? "Save" : "Update"}
              onClick={isCreatingNew ? addQuestionInList : updateQuestionInList}
            />
          </div>
        </Card>
      )}

      {/* Error Snackbar */}
      {phase === "Assessment" && ErrorMessage && (
        <FeedbackSnackbar
          open={open}
          message={ErrorMessage}
          severity={"error"}
          onClose={() => setOpen(false)}
        />
      )}

      {/* Upload Modal */}
      <Modal
        open={!!isUploadModalOpen}
        onClose={() => dispatch(closeUploadModal())}
      >
        <Box className={styles.modalBox}>
          <Box className={styles.modalHeader}>
            <Typography variant="h6" sx={{ fontWeight: 600 }}>
              {activeTab === "image" ? "Upload Image" : "Upload Video"}
            </Typography>
            <IconButton
              aria-label="close"
              onClick={() => dispatch(closeUploadModal())}
              sx={{ position: "absolute", right: 8, top: 8 }}
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box className={styles.modalTabs}>
            <Box
              className={`${styles.tab} ${
                activeTab === "image" ? styles.tabActive : ""
              }`}
              onClick={() => setActiveTab("image")}
            >
              Upload Image
            </Box>
            <Box
              className={`${styles.tab} ${
                activeTab === "video" ? styles.tabActive : ""
              }`}
              onClick={() => setActiveTab("video")}
            >
              Upload Video
            </Box>
          </Box>
          <Box
            className={styles.uploadBox}
            onClick={() => fileInputRef.current?.click()}
          >
            <Typography className={styles.uploadBoxIcon}>⬆</Typography>
            <Typography className={styles.uploadBoxText}>
              {selectedFile
                ? selectedFile.name
                : `Upload or Drop ${activeTab === "image" ? "Image" : "Video"}`}
            </Typography>
            <Typography className={styles.uploadBoxSubText}>
              {activeTab === "image"
                ? "JPG, PNG up to 2MB"
                : "MP4, MOV up to 10MB"}
            </Typography>
            <input
              type="file"
              ref={fileInputRef}
              hidden
              accept={activeTab === "image" ? "image/*" : "video/*"}
              onChange={handleFileSelect}
            />
          </Box>
          <Box className={styles.modalFooter}>
            <Button
              variant="contained"
              sx={{ background: "#DB1F42" }}
              onClick={handleSave}
              disabled={isUploading}
            >
              {isUploading ? "Uploading..." : "Save"}
            </Button>
          </Box>
        </Box>
      </Modal>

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

export default DefineQstnForQstnr;
