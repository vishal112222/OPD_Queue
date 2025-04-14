import { useState, useEffect } from "react";
import axios from "axios";


interface Choice {
  value: string;
  label?: string;
}
interface Question {
  _id: string;
  questionnaireId: string;
  type: string;
  text: string;
  choices: Choice[];
  alwaysGoTo: string;
  isDeleted: boolean;
  isEditing: boolean;
}
const useDigitalAvatar = () => {
  const [question, setQuestion] = useState<Question | null>(null);
  const [value, setValue] = useState<string[]>([]);
  const [userSpeech, setUserSpeech] = useState<string>("");
  const [chatGptResponse, setChatGptResponse] = useState<string>("");
  useEffect(() => {
    fetchQuestion();
  }, []);

  const fetchQuestion = async () => {
    try {
     const response = await axios.get(
      "http://localhost:8000/api/questionnaires/all-questionnaire",
      {
        withCredentials: true, // This allows cookies to be sent with the request
        headers: {
          Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiI2N2Y0ZTcwNTJiNTk3Y2ExNTg3OGU5OWEiLCJlbWFpbCI6ImFkbWluMUBnbWFpbC5jb20iLCJyb2xlcyI6WyJBZG1pbiJdLCJ0ZW5hbnRJZCI6IjY3ZjRlNmM2MmI1OTdjYTE1ODc4ZTk4OCIsImlhdCI6MTc0NDI2NjI1NSwiZXhwIjoxNzQ0MzUyNjU1fQ.9wMzr7rvepPR7TNXA2Nyh_5pRvMboIXQKYF24wSGukM`, // If your API supports Authorization headers
        },
      }
    );
    console.log("Response data:", response.data[0].questions[0]);
      setQuestion(response.data[0].questions[0]);
      speakQuestion("Lorem ipsum dolor sit amet, consectetur adipisicing elit"); // Speak the question when fetched
    } catch (error) {
      console.error("Error fetching question:", error);
    }
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue([event.target.value]);
  };
  const handleMultipleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = event.target.value;
    setValue((prev) =>
      prev.includes(selectedValue)
        ? prev.filter((val) => val !== selectedValue)
        : [...prev, selectedValue]
    );
  };

  const speakQuestion = async (text:string) => {
    try {
    //   const elevenLabsAPIKey = "sk_bceaef33addb51e53b04586f53584ac81ac571209543c7fc"; 
    //   const voiceCharlie = "IKne3meq5aSn9XLyUdCD";
    //   const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceCharlie}`, {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //       "xi-api-key": elevenLabsAPIKey,
    //     },
    //     body: JSON.stringify({
    //       text,
    //       model_id: "eleven_multilingual_v2",
    //       voice_settings: {
    //         stability: 0.5,
    //         similarity_boost: 0.8,
    //       },
    //     }),
    //   });

    //   if (!response.ok) {
    //     throw new Error("Failed to generate TTS audio");
    //   }

    //   const audioBlob = await response.blob();
    //   const audioUrl = URL.createObjectURL(audioBlob);
    //   const audio = new Audio(audioUrl);
    //   audio.play();
    } catch (error) {
      console.error("TTS error:", error);
    }
  };
  const classifyIntent = async (requestData) => {
    try {
      const response = await fetch(`http://localhost:8000/response`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(requestData),
      });
  
      console.log(" openaoi Response data:", response);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
  
      const data = await response.json();
      return data; // Return the JSON data
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
      throw error; // Rethrow the error to be handled by the caller
    }
  };
  
  return { question, value, handleChange, fetchQuestion, userSpeech, chatGptResponse ,setUserSpeech, setChatGptResponse ,handleMultipleChange,classifyIntent};
};

export default useDigitalAvatar;
