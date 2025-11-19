import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import { Room, RoomEvent, Track } from "livekit-client";
const SERVER_URL = "http://127.0.0.1:8003";
const LIVEKIT_URL = "wss://voicetest-lzl976kv.livekit.cloud";
import {
  chatgptResponse,
  setQuestion,
  setUserSpeech,
  setQuestionLoading,
} from "../../../redux/DigitalAvatarSlice";
import { useDispatch } from "react-redux";
import { RootState, useAppSelector } from "../../../redux/store";

const Livekit = () => {
  const dispatch = useDispatch();
  const roomRef = useRef<Room | null>(null);
  const [connected, setConnected] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  const [history, setHistory] = useState<{ speaker: string; text: string }[]>(
    []
  );
  const selectedQSTNR = useAppSelector(
    (state: RootState) => state.projectManagement.selectedQstnr
  );
  const [jsonInput] = useState(JSON.stringify(selectedQSTNR));
  const connectToLiveKit = async () => {
    try {
      console.log("🔄 Requesting token from backend...");

      const res = await axios.get(`${SERVER_URL}/get-token`, {
        params: {
          identity: "web-user",
          room: "survey-room",
        },
        withCredentials: true,
      });

      const { token, url } = res.data;
      console.log("✅ Received token");
      console.log("📍 Connecting to:", LIVEKIT_URL);

      const room = new Room({
        audio: true,
        video: false,
        adaptiveStream: true,
        dynacast: true,
      });

      // FIXED: Removed trailing space
      await room.connect(LIVEKIT_URL, token);

      console.log("✅ Connected to LiveKit Cloud!");
      roomRef.current = room;
      setConnected(true);
      console.log("📊 Room name:", room.name);
      console.log("👤 Local participant:", room.localParticipant.identity);

      // Request microphone permission and enable
      try {
        await navigator.mediaDevices.getUserMedia({
          audio: {
            echoCancellation: true,
            noiseSuppression: true,
          },
        });
        console.log("🎤 Microphone permission granted");

        await room.localParticipant.setMicrophoneEnabled(true);
        setMicEnabled(true);
        console.log("✅ Microphone enabled and publishing");
      } catch (micError) {
        console.error("❌ Microphone access denied:", micError);
        setMicEnabled(false);
        alert("Please allow microphone access to speak with the agent!");
      }

      try {
        const parsed = JSON.parse(jsonInput);

        await axios.post(`${SERVER_URL}/upload-questions`, parsed,{ withCredentials: true });

        console.log("📝 Uploaded new questionnaire");
      } catch (err) {
        console.error(err);
      }
      // Listen for TTS audio
      room.on(RoomEvent.TrackSubscribed, handleTrackSubscribed);

      // Listen for agent system messages (data packets)
      room.on(RoomEvent.DataReceived, handleDataReceived);

      // Log when participants join
      room.on(RoomEvent.ParticipantConnected, (participant) => {
        console.log("👥 Participant connected:", participant.identity);
      });

      // Log connection state changes
      room.on(RoomEvent.ConnectionStateChanged, (state) => {
        console.log("🔌 Connection state:", state);
      });
    } catch (err) {
      console.error("❌ Connect error:", err);
    }
  };
  const handleTrackSubscribed = (
    track: any,
    publication: any,
    participant: any
  ) => {
    console.log(
      "🎵 Track subscribed:",
      track.kind,
      "from",
      participant.identity
    );

    if (publication.kind === Track.Kind.Audio) {
      const audio = document.createElement("audio");
      audio.autoplay = true;
      track.attach(audio);
      console.log("🔊 Audio track attached and playing");
    }
  };

  // ----------------------------------------------------
  // 🟦 Receive DATA MESSAGES from agent.py
  // ----------------------------------------------------
  const handleDataReceived = (payload: Uint8Array, participant: any) => {
    const text = new TextDecoder().decode(payload);
    const msg = JSON.parse(text);

    console.log("📦 DATA RECEIVED:", msg);

    // first_question -> stop loader and set first question
    if (msg.type === "first_question") {
      dispatch(setQuestionLoading(false));
      dispatch(setQuestion(msg.question));
      return;
    }

    // next_question
    if (msg.type === "next_question") {
      dispatch(setQuestion(msg.question));
      return;
    }

    // completed
    if (msg.type === "completed") {
      setHistory((prev) => [...prev, { speaker: "system", text: msg.text }]);
      return;
    }

    // user speech -> store in Redux
    if (msg.speaker === "user") {
      dispatch(setUserSpeech(msg.text));
      return;
    }
    if (msg.speaker === "assistant") {
      dispatch(chatgptResponse(msg.text));
      return;
    }
  };

  // ----------------------------------------------------
  // 🟦 Upload Questions (starts new agent)
  // ----------------------------------------------------
  useEffect(() => {
    connectToLiveKit();
  }, []);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (roomRef.current) {
        roomRef.current.disconnect();
      }
    };
  }, []);
  return <div></div>;
};

export default Livekit;
