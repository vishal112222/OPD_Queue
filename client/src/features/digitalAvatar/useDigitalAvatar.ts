import { useState, useEffect, useRef, useCallback } from "react";
import axios from "axios";
import {
  RemoteTrack,
  RemoteTrackPublication,
  Room,
  RoomEvent,
  Track,
} from "livekit-client";
import useAxios from "../../api/useAxios";
import {
  addResponse,
  NextQuestion,
  removeResponse,
  setQuestion,
  setResponses,
  setSelectedAvatar,
  setquestionsCompleted,
  // toggleRecording,
  evaluateQstnrThunk,
  chatgptResponse,
  addAgentMessage,
  setUserSpeech as setUserSpeechAction,
  setQuestionLoading,
  setAgentHistory,
  setUserSpeech,
  setPreviewUrl,
  setFileName,
} from "../../redux/DigitalAvatarSlice";
import { useDispatch, useSelector } from "react-redux";
import store, {
  AppDispatch,
  RootState,
  useAppSelector,
} from "../../redux/store";
import { useMediaQuery } from "@mui/material";
import {
  getSignedUrlAPI,
  storeUserResponse,
  submitTranscript,
  submitTranscriptForAssessment,
  updateDceDocument,
  fetchProjectTranscript,
  fetchAssessmentTranscript,
} from "../../api/project";
import { selectAssessmentId } from "../../redux/assessmentSlice";
import { useDecDocuments } from "../AuditProjectFlow/phases/Scoping/useDceDocuments";
import { uploadEvidence } from "../../api/digitalAvatar";
import { useNavigate } from "react-router-dom";
import { getAuthInfo } from "../../api/auth";
type AgentMessagePayload = {
  speaker?: string;
  text?: string;
  type?: string;
  question?: NextQuestion;
};

type AgentTranscriptMessage = {
  speaker: string;
  text: string;
  type: string;
  timestamp: string;
};

const SERVER_URL = "/livekit";
// const SERVER_URL = "http://127.0.0.1:8003";
const LIVEKIT_URL = "wss://voicetest-lzl976kv.livekit.cloud";

const useDigitalAvatar = () => {
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const axiosInstance = useAxios();
  const { onFileChange } = useDecDocuments();
 

  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [isReadOnlyMode, setIsReadOnlyMode] = useState(false);
  const [readOnlyQuestions, setReadOnlyQuestions] = useState<NextQuestion[]>(
    []
  );
  const [showChatOnMobile, setShowChatOnMobile] = useState(false);
  const agentHistory = useSelector(
    (state: RootState) => state.digitalAvatar.agentHistory
  );
 const previewUrl = useSelector(
    (state: RootState) => state.digitalAvatar.previewUrl
  );
    const fileName = useSelector(
    (state: RootState) => state.digitalAvatar.fileName
  );
  const selectedQSTNR = useAppSelector(
    (state: RootState) => state.projectManagement.selectedQstnr
  );
  const selectedTask = useSelector(
    (state: RootState) => state.projectManagement.selectedTask
  );
  // Reference to the UserRecorder instance
  const recorderRef = useRef<{
    startRecording: () => Promise<void>;
    stopRecording: () => void;
  } | null>(null);
  const userLogin = useSelector(
    (state: RootState) => state.login.user?.roles[0]
  );
  const userId = useSelector((state: RootState) => state.login.user?.id);
  const currentQuestion = useSelector(
    (state: RootState) => state.digitalAvatar
  );
  const currentResponses = useSelector(
    (state: RootState) => state.digitalAvatar.currentResponses
  );
  const isUserSpeechSet = useSelector(
    (state: RootState) => state.digitalAvatar.userSpeech
  );
  const questionnaireId = useSelector(
    (state: RootState) => state.digitalAvatar.questionnaireId
  );
  const chatGptResponse = useSelector(
    (state: RootState) => state.digitalAvatar.chatgptResponse
  );
  const assessmentId = useSelector(selectAssessmentId);
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const questionsCompleted = useSelector(
    (state: RootState) => state.digitalAvatar.questionsCompleted
  );
  const isRecording = useSelector(
    (state: RootState) => state.digitalAvatar.isRecording
  );
  const selectedAvatar = useSelector(
    (state: RootState) => state.digitalAvatar.selectedAvatar
  );

  const isUploadModalOpen = useSelector(
    (state: RootState) => state.digitalAvatar.isUploadModalOpen
  );

  const isQuestionLoading = useSelector(
    (state: RootState) => state.digitalAvatar.isQuestionLoading
  );
  const userSpeech = useSelector(
  (state: RootState) => state.digitalAvatar.userSpeech
);

  const userLoginid = useSelector((state: RootState) => state.login.user?.id);
  const roomRef = useRef<Room | null>(null);
  const [isLivekitConnected, setIsLivekitConnected] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const isMobile = useMediaQuery("(max-width:768px)");
  const [mobileView, setMobileView] = useState(false);

  useEffect(() => {
    setMobileView(isMobile);
  }, [isMobile]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const loadTranscript = async () => {
      const projectId = selectedProject?._id;
      const questionnaireId = selectedQSTNR?.id;

      if (!questionnaireId || agentHistory.length > 0) return;

      try {
        let transcript;
        if (selectedProject?.currentAuditStage === "assessment" && assessmentId) {
          transcript = await fetchAssessmentTranscript(axiosInstance, assessmentId);
        } else if (projectId) {
          transcript = await fetchProjectTranscript(
            axiosInstance,
            projectId,
            questionnaireId
          );
        }

        if (Array.isArray(transcript) && transcript.length > 0) {
          dispatch(setAgentHistory(transcript));
        }
      } catch (error) {
        console.error("Failed to load transcript:", error);
      }
    };

    loadTranscript();
  }, [
    agentHistory.length,
    assessmentId,
    axiosInstance,
    dispatch,
    selectedProject?._id,
    selectedProject?.currentAuditStage,
    selectedQSTNR?.id,
  ]);

const validateUploadFile = async (file: File): Promise<string | null> => {
  if (file.size === 0) return "File is empty";

  const MAX_SIZE = 10 * 1024 * 1024;
  if (file.size > MAX_SIZE) return "File exceeds 10MB";

  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "application/pdf",
    "text/plain",
  ];

  if (!allowedTypes.includes(file.type))
    return "Unsupported file type";

  if (file.type === "text/plain") {
    const text = await file.text();

    const scriptPattern =
      /<script|javascript:|onerror=|onload=/i;

    if (scriptPattern.test(text))
      return "Script content detected";
  }

  return null;
};

  const saveTranscriptMessage = useCallback(
    async (message: AgentTranscriptMessage) => {
      const latestState = store.getState();

      const latestHistory = latestState.digitalAvatar.agentHistory;
      const qstnrId = latestState.projectManagement.selectedQstnr?.id;
      const projectId = latestState.projectView.selectedProject?._id;

      if (!qstnrId || !projectId) return;

      const updatedTranscript = [...latestHistory, message];
      if (selectedProject?.currentAuditStage === "assessment") {
        await submitTranscriptForAssessment(axiosInstance, assessmentId, {
          questionnaireId: qstnrId,
          transcript: updatedTranscript,
        });
      } else {
        await submitTranscript(axiosInstance, projectId, {
          questionnaireId: qstnrId,
          transcript: updatedTranscript,
        });
      }
    },
    [axiosInstance]
  );

  const fetchNextQuestion = async () => {
    if (!userLogin) {
      console.error("User login is undefined");
      return;
    }

    if (
      (currentQuestion?.alwaysGoTo === "" ||
        currentQuestion?.alwaysGoTo === null) &&
      (currentQuestion?.branchingLogic === null ||
        currentQuestion?.branchingLogic?.length === 0)
    ) {
      navigate("/landing/pending-evidences");
    }
    // Normalize choiceValue based on question type
    let choiceValue: string[] = [];
    if (currentQuestion.type === "multiple_choice") {
      if (chatGptResponse) {
        choiceValue = chatGptResponse.split(",").map((option) => option.trim());
      } else if (currentResponses) {
        choiceValue = currentResponses;
      }
    } else if (
      currentQuestion.type === "single_choice" ||
      currentQuestion.type === "short_text" ||
      currentQuestion.type === "long_text" ||
      currentQuestion.type === "file_type"
    ) {
      if (chatGptResponse) {
        choiceValue = [chatGptResponse];
      } else if (currentResponses) {
        choiceValue = currentResponses;
      }
    }

    // Store response only for supported types
    const supportedTypes = [
      "single_choice",
      "short_text",
      "long_text",
      "multiple_choice",
      "file_type",
    ];
    if (supportedTypes.includes(currentQuestion.type)) {
      const userResponseToStore = {
        questionId: currentQuestion._id,
        choiceValue,
        assessmentId,
        projectId: selectedProject?._id || "",
      };  

      const storeTranscriptPayload = {
        questionnaireId: selectedQSTNR?.id,
        transcript: agentHistory,
      };

      await storeUserResponse(userLogin, axiosInstance, userResponseToStore);
      // Ensure we have a valid project id before submitting the transcript
      const projectId = selectedProject?._id;
      if (!projectId) return;
      if (selectedProject?.currentAuditStage === "assessment") {
        await submitTranscriptForAssessment(axiosInstance, assessmentId, storeTranscriptPayload);
      } else {
        await submitTranscript(axiosInstance, projectId, storeTranscriptPayload);
      }
    }

    const payload = {
      questionnaireId,
      currentQuestionId: currentQuestion._id,
      responses: {
        [currentQuestion._id]: currentResponses ?? [],
      } as Record<string, string[]>,
      assesmentId: assessmentId,
      projectId: selectedProject?._id || "",
    };

    const resultAction = await dispatch(
      evaluateQstnrThunk({ payload, axiosInstance })
    );

    if (
      selectedAvatar === "manual" &&
      evaluateQstnrThunk.fulfilled.match(resultAction) &&
      resultAction.payload?.text
    ) {
      dispatch(
        addAgentMessage({
          speaker: "assistant",
          text: resultAction.payload.text,
          type: "question",
          timestamp: new Date().toISOString(),
        })
      );
    }

    dispatch(setResponses([]));
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (currentQuestion.type !== "multiple_choice") {
      console.log("handleChange value=======", value);
      dispatch(setResponses([value]));
      if (selectedAvatar === "manual") {
        dispatch(
          addAgentMessage({
            speaker: "user",
            text: value,
            type: "chat",
            timestamp: new Date().toISOString(),
          })
        );
      }
    }
  };

  const handleMultipleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = event.target.value;
    if (currentResponses?.includes(selectedValue)) {
      dispatch(removeResponse(selectedValue));
    } else {
      dispatch(addResponse(selectedValue));
    }

    if (selectedAvatar === "manual") {
      dispatch(
        addAgentMessage({
          speaker: "user",
          text: selectedValue,
          type: "chat",
          timestamp: new Date().toISOString(),
        })
      );
    }
  };

  const toggleChatWindow = () => {
    setIsChatOpen(!isChatOpen);
  };

  const onFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
      const error = await validateUploadFile(file);

        if (error) {
          event.target.value = "";
          return;
        }
    if (file) {
      dispatch(setFileName(file.name));

      // Show preview for image types
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        dispatch(setPreviewUrl(url));
      } else {
        dispatch(setPreviewUrl(null)); // or show PDF/doc icon etc.
      }

      if (
        currentQuestion.requirements !== null ||
        currentQuestion.requirements !== undefined
      ) {
        console.log("currentQuestion.requirements", selectedTask);
        const handleUpload = async (file: File) => {
          try {
            const response = await getSignedUrlAPI(
              axiosInstance,
              file.name,
              file.type,
              selectedProject?._id || ""
            );

            const signedUrl = response.data?.signedUrl;
            const uploadedUrl = response.data?.fileUrl;

            if (!signedUrl || !uploadedUrl) {
              throw new Error("Missing signed URL or file URL from response.");
            }

            const uploadResponse = await fetch(signedUrl, {
              method: "PUT",
              headers: { "Content-Type": file.type },
              body: file,
            });

            if (!uploadResponse.ok) {
              throw new Error(
                `Failed to upload file to S3: ${uploadResponse.statusText}`
              );
            }

            const evidenceCategory = currentQuestion.evidenceReference;

            const newEvidence = {
              name: file.name,
              type: file.type,
              url: uploadedUrl,
              questionId: currentQuestion._id,
              qstnrId: currentQuestion.questionnaireId,
              evidenceCategory,
              refName: "",
              testingProcedure: currentQuestion.testingProcedure,
            };
            const cdeDocumentPayload = {
              fileName: file.name,
              fileType: "document",
              s3Path: uploadedUrl,

              status: "uploaded",
              uploadedAt: new Date(),
              uploadedBy: userLoginid,
              folderName: "PI-dev-temp",
            };

            dispatch(setResponses([newEvidence.url]));
            if (selectedProject?.currentAuditStage === "assessment") {
              await uploadEvidence(
                axiosInstance,
                selectedTask?._id || "",
                newEvidence
              );
            } else {
              await updateDceDocument(
                axiosInstance,
                selectedProject?._id || "",
                cdeDocumentPayload
              );
            }
          } catch (error) {
            console.error("Upload failed:", error);
          }
        };
        handleUpload(file);
      } else {
        await onFileChange(event);
      }
      // Reset input so same file can be re-selected later if needed
      event.target.value = "";
    }
  };

  const handlePreviousQuestion = () => {
    if (isReadOnlyMode && readOnlyQuestions.length > 0) {
      const newIndex = Math.max(0, currentQuestionIndex - 1);
      setCurrentQuestionIndex(newIndex);
      dispatch(setQuestion(readOnlyQuestions[newIndex]));
    }
    // Add any other previous question logic for normal mode here
  };

  const fetchQuestion = async () => {
    try {
      const questions = selectedQSTNR?.questions;
      const currentQuestionTracker = selectedQSTNR?.currentQuestionTracker;

      if (questions && questions.length > 0) {
        let question;

        if (currentQuestionTracker) {
          const trackerIndex = questions.findIndex(
            (q) => q._id === currentQuestionTracker
          );
          question =
            trackerIndex !== -1
              ? questions[Math.min(trackerIndex + 1, questions.length - 1)]
              : questions[0];
        } else {
          question = questions[0];
        }
        if (selectedAvatar === "manual") {
          dispatch(
            addAgentMessage({
              speaker: "assistant",
              text: question.text,
              type: "question",
              timestamp: new Date().toISOString(),
            })
          );
        }

        dispatch(setQuestion(question));

        // NEW: Clear the selected responses for non-saved types
        if (
          question.type === "single_choice" ||
          question.type === "multiple_choice"
        ) {
          dispatch(setResponses([]));
        }
      }
    } catch (error) {
      console.error("Error fetching question:", error);
    }
  };
  const handleAgentData = useCallback(
    async (payload: AgentMessagePayload | null) => {
      if (!payload) return;

      // 1. Question events
      if (
        payload.type === "first_question" ||
        payload.type === "next_question"
      ) {
        if (payload.question) {
          dispatch(setQuestion(payload.question));
          dispatch(setResponses(payload.question.currentResponses ?? []));
          dispatch(chatgptResponse(""));
          dispatch(setQuestionLoading(false));
          dispatch(
            addAgentMessage({
              speaker: "assistant",
              text: payload.question.text ?? "",
              type: "question",
              timestamp: new Date().toISOString(),
            })
          );

          await saveTranscriptMessage({
            speaker: "assistant",
            text: payload.question.text ?? "",
            type: "question",
            timestamp: new Date().toISOString(),
          });
        }
        return;
      }

      // 2. Completed
      if (payload.type === "completed") {
        dispatch(setquestionsCompleted(true));
        if (payload.text) {
          dispatch(
            addAgentMessage({
              speaker: "assistant",
              text: payload.text,
              type: "system",
              timestamp: new Date().toISOString(),
            })
          );
          await saveTranscriptMessage({
            speaker: "assistant",
            text: payload.text ?? "",
            type: "system",
            timestamp: new Date().toISOString(),
          });
        }
        return;
      }

      // 3. Normal messages
      const speaker = payload.speaker ?? "";
      const text = payload.text ?? "";
      if (!text) return;

      if (speaker === "user") {
        dispatch(setUserSpeechAction(text));
        dispatch(setUserSpeech(text));
      }

      if (speaker === "assistant") dispatch(chatgptResponse(text));

      dispatch(
        addAgentMessage({
          speaker,
          text,
          type: "chat",
          timestamp: new Date().toISOString(),
        })
      );
      await saveTranscriptMessage({
        speaker: speaker ?? "",
        text: text ?? "",
        type: "chat",
        timestamp: new Date().toISOString(),
      });
    },
    [dispatch]
  );

  const handleNextQuestion = () => {
    if (isReadOnlyMode && readOnlyQuestions.length > 0) {
      const newIndex = Math.min(
        readOnlyQuestions.length - 1,
        currentQuestionIndex + 1
      );
      setCurrentQuestionIndex(newIndex);
      dispatch(setQuestion(readOnlyQuestions[newIndex]));
    } else {
      dispatch(setFileName(null));
         dispatch(setPreviewUrl(null));
        dispatch(setUserSpeech(""));
      fetchNextQuestion();
    }
  };

  const handleAvatarClick = () => {
    if (!isReadOnlyMode) {
      // dispatch(setSelectedAvatar("avatar"));
      return;
    }
  };

  const handleManualClick = () => {
    dispatch(setSelectedAvatar("manual"));
    dispatch(
      addAgentMessage({
        speaker: "assistant",
        text: currentQuestion.text,
        type: "question",
        timestamp: new Date().toISOString(),
      })
    );
  };
  const handleTrackSubscribed = useCallback(
    (track: RemoteTrack, publication: RemoteTrackPublication) => {
      if (publication.kind === Track.Kind.Audio) {
        const audio = document.createElement("audio");
        audio.autoplay = true;
        track.attach(audio);
      }
    },
    []
  );

  const handleDataReceived = useCallback(
    (payload: Uint8Array) => {
      try {
        const text = new TextDecoder().decode(payload);
        const data: AgentMessagePayload = JSON.parse(text);
        console.log("Received LiveKit data:", data);
        handleAgentData(data);
      } catch (error) {
        console.error("Failed to parse LiveKit payload:", error);
      }
    },
    [handleAgentData]
  );

  const connectToLiveKit = useCallback(async () => {
    try {
      console.log("➡ Requesting LiveKit token...");
      dispatch(setQuestionLoading(true));

      const res = await axios.get(`${SERVER_URL}/get-token`, {
        params: {
          identity: userId,
          room: `survey-${userId}-${Date.now()}`,
        },
      });

      const { token, room: roomName } = res.data;

      console.log("🟢 LiveKit Token Received", token);
      console.log("   ROOM:", roomName);
      // console.log("   TOKEN:", token.substring(0, 20) + "...");

      const livekitRoom = new Room({
        adaptiveStream: true,
        dynacast: true,
      });

      console.log("➡ Connecting to LiveKit SFU:", LIVEKIT_URL);

      await livekitRoom.connect(LIVEKIT_URL, token);

      console.log("✅ Successfully connected to LiveKit room:", roomName);

      roomRef.current = livekitRoom;
      setIsLivekitConnected(true);

      // 2️⃣ Get backend API auth token
      const auth = await getAuthInfo(axiosInstance);
      const backendToken = auth.data.token;
      try {
        await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
          },
        });

        await livekitRoom.localParticipant.setMicrophoneEnabled(true);
        setMicEnabled(true);
        console.log("🎤 Microphone enabled");
      } catch (error) {
        console.error("❌ Microphone access denied:", error);
        setMicEnabled(false);
      }

      if (selectedQSTNR) {
        try {
          const selectedQuestionnaire = selectedQSTNR; // your selected questionnaire object
          const questions = selectedQuestionnaire.questions || [];

          let questionToSend;

          if (selectedQuestionnaire.currentQuestionTracker) {
            questionToSend = questions.find(
              (q) => q._id === selectedQuestionnaire.currentQuestionTracker
            );
          }

          if (!questionToSend) {
            questionToSend = questions[0];
          }

          const questionnairePayload = {
            ...selectedQuestionnaire,
            questions: [questionToSend],
          };

          const payload = {
            ...questionnairePayload,
            roomName,
            projectId: selectedProject?._id,
            assessmentId,
          };

          await axios.post(`${SERVER_URL}/upload-questions`, payload, {
            headers: {
              "X-Auth-Token": backendToken,
            },
          });

          console.log("🟢 Questionnaire uploaded successfully");
        } catch (uploadError) {
          console.error("❌ Failed to upload questionnaire:", uploadError);
        }
      }

      // 5️⃣ Attach LiveKit event listeners
      livekitRoom.on(RoomEvent.TrackSubscribed, handleTrackSubscribed);
      livekitRoom.on(RoomEvent.DataReceived, handleDataReceived);

      console.log("📡 LiveKit listeners attached");
    } catch (err) {
      console.error("❌ LiveKit connect error:", err);
    }
  }, [
    handleTrackSubscribed,
    handleDataReceived,
    selectedQSTNR,
    axiosInstance,
    userId,
    selectedProject?._id,
    assessmentId,
    dispatch,
  ]);

  const disconnectFromLiveKit = useCallback(() => {
    if (!roomRef.current) {
      return;
    }
    roomRef.current.off(RoomEvent.TrackSubscribed, handleTrackSubscribed);
    roomRef.current.off(RoomEvent.DataReceived, handleDataReceived);
    roomRef.current.disconnect();
    roomRef.current = null;
    setIsLivekitConnected(false);
    setMicEnabled(false);
    dispatch(setQuestionLoading(false));
  }, [handleTrackSubscribed, handleDataReceived, dispatch]);

  const cleanedChat = agentHistory.filter(
    (msg) =>
      (msg.speaker === "user" || msg.speaker === "assistant") &&
      msg.text &&
      msg.text.trim() !== ""
  );
  return {
    currentQuestion,
    questionsCompleted,
    value: currentResponses,
    dispatch,
    setResponses,
    toggleChatWindow,
    fetchNextQuestion,
    handleChange,
    isChatOpen,
    setIsChatOpen,
    userSpeech,
    chatGptResponse,
    setUserSpeech: (text: string) => dispatch(setUserSpeechAction(text)),
    handleMultipleChange,
    connectToLiveKit,
    disconnectFromLiveKit,
    isLivekitConnected,
    micEnabled,
    mobileView,
    setMobileView,
    isMobile,
    recorderRef,
    // handlePlayPauseClick,
    previewUrl,
    setPreviewUrl,
    fileName,
    setFileName,
    onFileUpload,
    isSubmitted,
    setIsSubmitted,
    navigate,
    selectedAvatar,
    isRecording,
    isQuestionLoading,
    handlePreviousQuestion,
    fetchQuestion,
    selectedQSTNR,
    setReadOnlyQuestions,
    setIsReadOnlyMode,
    isReadOnlyMode,
    readOnlyQuestions,
    setCurrentQuestionIndex,
    currentQuestionIndex,
    handleNextQuestion,
    handleAvatarClick,
    handleManualClick,
    showChatOnMobile,
    setShowChatOnMobile,
    isUploadModalOpen,
    cleanedChat,
    agentHistory,
    isUserSpeechSet,
  };
};

export default useDigitalAvatar;
