import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUsername, setPassword, setMessage, togglePasswordVisibility, setAuthDetails } from '../../redux/loginSlice';
import useAxios from '../../api/useAxios';
import axios from 'axios';

const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const axiosInstance = useAxios();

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


    try {
      const response = await axiosInstance.post('/api/auth/login', loginData, { withCredentials: true });
      console.log("API response:", response.data);

      if (response.data.success) {   //-------------------------------   Success spelling is wrong....  ---------------------------->
        const { user } = response.data;
        
        const authDetails = {
          user: { id: user.id, name: user.name, role: user.role },
          // token: response.data.token,
          allowedMenuItems: [
            { id: 1, path: "/landing/dashboard", icon: "Dashboard", label: "Dashboard", tooltip: "Click here for the dashboard" },
            { id: 2, path: "/landing/projects", icon: "Projects", label: "Projects", tooltip: "Click here for the projects" },
            { id: 3, path: "/landing/clients", icon: "Clients", label: "Clients", tooltip: "Click here for the clients" },
            { id: 4, path: "/landing/questionnaire", icon: "Projects", label: "Questionnaire Admin", tooltip: "Click here for the questionnaire admin" },
            { id: 4, path: "/landing/users", icon: "Projects", label: "User Management", tooltip: "Click here for the User management" },
          ],
          isAuthenticated: true
        };
        dispatch(setAuthDetails(authDetails));
        console.log("navigating to /landing/dashboard");
        navigate("/landing/");
        // sessionStorage.setItem('authToken', response.data.token);
      } else {
        dispatch(setMessage(response.data.message || "Invalid credentials"));
      }
    } catch (error: any) {
      console.error('Login Error:', error);
      if (axios.isAxiosError(error)) {
        console.error("Axios error response:", error.response);
      }
      dispatch(setMessage('Invalid username or password'));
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