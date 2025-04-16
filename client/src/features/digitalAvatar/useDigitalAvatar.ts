import { useState, useEffect } from "react";
import axios from "axios";
import { useMediaQuery } from "@mui/material";
import useAxios from "../../api/useAxios";
import { addResponse, evaluateQstnrThunk, removeResponse, setResponses } from "../../redux/DigitalAvatarSlice";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { Palette } from "@mui/icons-material";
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
  const dispatch: AppDispatch = useDispatch();
  const axiosInstance = useAxios();
  const [question, setQuestion] = useState<Question | null>(null);
  const [userSpeech, setUserSpeech] = useState<string>("");
  const [chatGptResponse, setChatGptResponse] = useState<string>("");
  const [isPlayingIcon, setIsPlayingIcon] = useState<boolean>(true);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [questionnaireId, setQuestionnaireId] = useState<string | null>(null);
  
  const currentQuestion = useSelector((state: RootState) => state.digitalAvatar);
  const currentResponses = useSelector((state: RootState) => state.digitalAvatar.currentResponses);

  console.log("currentQuestion", currentQuestion);

  useEffect(() => {
    fetchQuestion();    
  }, []);

    const isMobile = useMediaQuery("(max-width:768px)");
    const [mobileView, setMobileView] = useState(false);
  
    useEffect(() => {
      setMobileView(isMobile);
    }, [isMobile]);
  
  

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
    console.log("Response data:", response.data[0]);
    setQuestionnaireId(response.data[0]._id);
      setQuestion(response.data[0].questions[0]);
      speakQuestion("Lorem ipsum dolor sit amet, consectetur adipisicing elit"); // Speak the question when fetched
    } catch (error) {
      console.error("Error fetching question:", error);
    }
  };

  
  const fetchNextQuestion = async () => {
    console.log("hello")
    // if (!questionnaireId || !currentQuestion._id) {
    //   console.warn("Questionnaire ID or Question ID is missing.");
    //   return;
    // }
    
    const payload = {
      questionnaireId,
      currentQuestionId: question?._id ||currentQuestion._id,
      responses: {
        [question?._id || currentQuestion._id]: currentResponses,
      }
    };
    dispatch(evaluateQstnrThunk({ payload, axiosInstance }));
  };

  
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    
    
    if (currentQuestion.type !== 'multiple_choice') {
      dispatch(setResponses([value]));
    }
  };  const handleMultipleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedValue = event.target.value;
    
    // For multiple choice, toggle the value in the array
    if (currentResponses.includes(selectedValue)) {
      dispatch(removeResponse(selectedValue));
    } else {
      dispatch(addResponse(selectedValue));
    }
  };
  const toggleChatWindow = () => {
    setIsChatOpen(!isChatOpen);
  };


  const handleIntent = async (intent :string, chatgptContent :string) => {
    switch (intent) {
      case "Good Response":
        break;

      case "Clarifying Question":
        speakQuestion(chatgptContent);
        break;
      case "Irrelevant to the question":
        speakQuestion(chatgptContent);
        break;
      case "ACTION":
        speakQuestion("Could you please elaborate more?");
        break;
      default:
        console.warn("Unhandled intent:", intent);
        break;
    }
  };
  const speakQuestion = async (text:string) => {
    try {
      console.log("Speaking question:", text);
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
  const classifyIntent = async (requestData :object) => {
    try {
      const response = await fetch(`http://127.0.0.1:8000/response`, {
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
      return data; 
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
      throw error;
    }
  };
  const OpenAiResponse = async () => {
    try {
      if (userSpeech !== "") {
        const requestdata = {
          question: "What kind of business do you have?",
          responsetype: "single_choice",
          possible_responses: ["online", "Merchant"],
          user_comment: "My project",
          additional_knowledge: "",
          question_explaination: "",
          chatHistory: [],
        };
        console.log(requestdata);
        setChatGptResponse("Online."); 
        return
        const data = await classifyIntent(requestdata);
        const userContent = data.response[0].content;
        const chatgptContent = data.response[1].content;
        const intent = data.response[0].intent;
        console.log("User Content:", userContent);
        console.log("ChatGPT Content:", chatgptContent);
        console.log("Intent:", intent);
        handleIntent(intent, chatgptContent);
      }
    } catch (error) {
      console.error("There was a problem with the fetch operation:", error);
    }
  };
  return { mobileView, isMobile, setMobileView, question, value:currentResponses,toggleChatWindow,fetchNextQuestion, handleChange, fetchQuestion,isChatOpen,setIsChatOpen, userSpeech,handleIntent, chatGptResponse ,setUserSpeech,OpenAiResponse,isPlayingIcon,setIsPlayingIcon, setChatGptResponse ,handleMultipleChange,classifyIntent,speakQuestion};
};

export default useDigitalAvatar;
