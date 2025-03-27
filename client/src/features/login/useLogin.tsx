import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../redux/loginSlice";
import { AppDispatch } from "../../redux/store";
import useAxios from "../../api/useAxios";
import { useState } from "react";

const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleCredentials = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const action =
      name === "username" ? setUsername(value) : setPassword(value);
    console.log("action", action);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) {
      console.log("Please fill out all fields");
      return;
    }
    const credentials = { userEmail: username, password };
    const resultAction = await dispatch(
      loginUser({ credentials, axiosInstance })
    );

    if (resultAction.type === "login/loginUser/fulfilled") {
      setPassword("");
      setUsername("");
      navigate("/landing/");
    }
  };
  return {
    username,
    password,
    handleCredentials,
    handleSubmit,
  };
};

export default useLogin;
