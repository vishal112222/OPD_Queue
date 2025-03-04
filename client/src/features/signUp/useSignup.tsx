import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../redux/store';
import { updateField, validateField, setActiveStep, generateCaptcha, togglePasswordVisibility, toggleRepeatPasswordVisibility } from "../../redux/signupSlice";
import useAxios from '../../api/useAxios';

const useSignup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const axiosInstance = useAxios();

  const { formData, validation, captchaText, showPassword, showRepeatPassword, activeStep } = useSelector((state: RootState) => state.signup);

  // UseEffect to generate CAPTCHA when component mounts
  useEffect(() => {
    dispatch(generateCaptcha());
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    dispatch(updateField({ name: name as keyof typeof formData, value }));
    dispatch(validateField({ name, value }));
  };

  const handlePasswordVisibility = () => dispatch(togglePasswordVisibility());
  const handleRepeatPasswordVisibility = () => dispatch(toggleRepeatPasswordVisibility());

  const handleCaptchaRefresh = () => dispatch(generateCaptcha());

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    Object.keys(formData).forEach((field) => {
      dispatch(validateField({ name: field, value: String(formData[field as keyof typeof formData] ?? '') }));
    });

    if (!Object.values(validation).every(Boolean)) {
      alert('Please fix the errors before submitting.');
      return;
    }

    if (formData.password !== formData.repeatPassword) {
      alert("Passwords do not match!");
      return;
    }
    if (formData.captcha !== captchaText) {
      alert("Captcha does not match!");
      return;
    }

    const data = {
      tenantName: formData.tenantEmail,
      tenantEmail: formData.tenantEmail,
      password: formData.password,
      tenantPhone: Number(formData.tenantPhone),
      tenantPhoneCountryCode: Number(formData.tenantPhoneCountryCode),
      status: "inActive",
    };


    try {
      const response = await axiosInstance.post('/api/auth/register', data, { withCredentials: true });
      console.log("response.data", response.data);
      console.log("response.data.tenantId", response.data.tenantId);
      const tenantId = localStorage.setItem('tenantId', JSON.stringify(response.data.tenantId)); // SAVING TO THE LOCAL STORAGE
      console.log("tenantId in local storage:", tenantId);
      //console.log("response.data.tenantId", localStorage.setItem('tenantId', JSON.stringify(response.data.tenantId)));
      if (response.data.message === 'OTP sent to registered email and phone.') {
        dispatch(setActiveStep(1));
        navigate('/verify-otp');
      } else {
        alert('User already exists');
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 400) {
          alert('Bad Request: Please check the information you provided.');
        } else if (error.response?.status === 409) {
          alert('User already exists.');
        } else {
          alert('An unknown error occurred. Please try again later.');
        }
      } else {
        alert('Network error. Please try again later.');
      }
    }
  };

  return {
    formData,
    validation,
    showPassword,
    showRepeatPassword,
    captchaText,
    activeStep,
    handleChange,
    handlePasswordVisibility,
    handleRepeatPasswordVisibility,
    handleCaptchaRefresh,
    handleSubmit,
  };
};

export default useSignup;