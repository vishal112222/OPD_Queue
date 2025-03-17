import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUsername, setPassword, setMessage, togglePasswordVisibility, loginUser } from '../../redux/loginSlice';
import { AppDispatch } from '../../redux/store';

const useLogin = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { username, password, message, showPassword } = useSelector((state: any) => state.login);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    name === "username" ? dispatch(setUsername(value)) : dispatch(setPassword(value));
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

    const loginData = { userEmail: username, password };
    console.log("Sending API request with data:", loginData);

    const resultAction = await dispatch(loginUser(loginData));

    if (loginUser.fulfilled.match(resultAction)) {
      console.log("navigating to /landing/dashboard");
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