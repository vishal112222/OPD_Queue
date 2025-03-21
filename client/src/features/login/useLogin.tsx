import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  setUsername,
  setPassword,
  setMessage,
  togglePasswordVisibility,
  loginUser,
  LoginCredentials,
} from "../../redux/loginSlice";
import { AppDispatch, RootState } from "../../redux/store";
import useAxios from "../../api/useAxios";
import { LoginResponseSuccess } from "../../redux/loginSlice";

const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const navigate = useNavigate();

  const { username, password, message, showPassword } = useSelector(
    (state: RootState) => state.login
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const action =
      name === "username" ? setUsername(value) : setPassword(value);
    dispatch(action);
  };

  const handlePasswordVisibility = () => {
    dispatch(togglePasswordVisibility());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      dispatch(setMessage("Please fill out all fields"));
      return;
    }

    const credentials: LoginCredentials = { userEmail: username, password };

    const resultAction = await dispatch(
      loginUser({ credentials, axiosInstance })
    );
    const { payload } = resultAction;
    const typedPayload = payload as LoginResponseSuccess;
    if (typedPayload.response.data.success ) {
      navigate("/landing/");
    }
  };
  return {
    username,
    password,
    message,
    showPassword,
    handleChange,
    handlePasswordVisibility,
    handleSubmit,
  };
};

export default useLogin;
