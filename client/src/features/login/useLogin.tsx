import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setUsername, setPassword, setMessage, togglePasswordVisibility, resetLoginState, setLoginDetails, resetLoginDetails, updateLoginDetails, setAuthDetails } from '../../redux/loginSlice';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useState, useEffect } from "react";
import { getUsers } from "../api/user";
import useAxios from "../api/useAxios";

const useLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  // const axiosInstance = useAxios();

  const { username, password, message, showPassword } = useSelector((state: any) => state.login);
  // console.log("username", username);
  // console.log("password", password);
  // const [user, setUser] = useState({
  //   email: "",
  //   password: "",
  // });

  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState(null);
  // const [data, setData] = useState([]);

  // useEffect(() => {
  //   const fetchData = async () => {
  //     try {
  //       const response = await getUsers(axiosInstance); // Replace with your API
  //       setData(response); // Assuming the response is an array of users
  //       console.log("response.data", response);
  //     } catch (error) {
  //       console.error("Error fetching data:", error);
  //     }
  //   };

  //   fetchData();
  // }, [axiosInstance]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === 'username') {
      dispatch(setUsername(value));
    } else if (name === 'password') {
      dispatch(setPassword(value));
    } else {
      // setUser((prevUser) => ({ ...prevUser, [name]: value }));
    }
  };

  const handlePasswordVisibility = () => {
    dispatch(togglePasswordVisibility());
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !password) {
      dispatch(setMessage('Please fill out all fields'));
      return;
    }

    // const data = { username, password };
    // console.log('Sending data to backend:', data);

    const authDetails = {
      user: {
        id: "1",
        name: "Admin",
        role: "Admin"
      },
      token: "some-token",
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
    // try {
    //   // const response = await axios.post('http://localhost:8081/auth/login', data, { withCredentials: true });
    //   toast.success("You are successfully logged in");
    //   dispatch(resetLoginState());
    //   setTimeout(() => navigate('/Test'), 1500);
    // } catch (error) {
    //   toast.error('Invalid username or password');
    //   console.error('Error logging in:', error);
    // }
    navigate('/landing');
  };

  // const login = async () => {
  //   setLoading(true);
  //   setError(null);

  //   try {
  //     dispatch(setLoginDetails(user));
  //     console.log("User Logged In:", user);
  //     navigate("/landing");
  //     setLoading(false);
  //   } catch (error) {
  //     console.error("Error during login:", error);
  //     dispatch(resetLoginDetails());
  //     setLoading(false);
  //   }
  // };


  // const handleEmailChange = (newEmail: Partial<User>) => {
  //   dispatch(updateLoginDetails(newEmail));
  // };

  return {
    username,
    password,
    message,
    showPassword,
    handleChange,
    handlePasswordVisibility,
    handleSubmit,
    // User,
    // loading,
    // error,
    // auth,
    // handleEmailChange,
    // login,
    // data,
  };
};

export default useLogin;