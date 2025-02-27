import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

interface FormData {
  username: string;
  password: string;
  repeatPassword: string;
  phoneNumber: string;
  captcha: string;
  countryCode?: string;
}

const useSignup = () => {
  const navigate = useNavigate();

  const initialFormData: FormData = {
    username: '',
    password: '',
    repeatPassword: '',
    phoneNumber: '',
    captcha: '',
    countryCode: '',
  };

  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [validation, setValidation] = useState({
    username: true,
    password: true,
    repeatPassword: true,
    phoneNumber: true,
    captcha: true,
  });

  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState<boolean>(false);
  const [captchaText, setCaptchaText] = useState<string>('');
  const [activeStep, setActiveStep] = useState<number>(0);

  const generateCaptcha = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz1234567890';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
      captcha += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    setCaptchaText(captcha); // Update CAPTCHA text state
  };

  // UseEffect to generate CAPTCHA when component mounts
  useEffect(() => {
    generateCaptcha();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
    validateField(name, value);
  };

  const handlePasswordVisibility = () => setShowPassword(!showPassword);
  const handleRepeatPasswordVisibility = () => setShowRepeatPassword(!showRepeatPassword);

  const handleCaptchaRefresh = () => {
    generateCaptcha(); // Refresh CAPTCHA by generating a new one
    setFormData((prevData) => ({
      ...prevData,
      captcha: '', // Clear the CAPTCHA input field when refreshed
    }));
  };

  const validateField = (fieldName: string, value: string) => {
    let isValid = true;

    if (fieldName === 'username') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      isValid = emailRegex.test(value);
    }

    if (fieldName === 'password') {
      const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,14}$/;
      isValid = passwordRegex.test(value); // Correct regex for password
    }

    if (fieldName === 'repeatPassword') {
      isValid = value === formData.password;
    }

    if (fieldName === 'phoneNumber') {
      const phoneRegex = /^[0-9]{10}$/;
      isValid = phoneRegex.test(value);
    }

    if (fieldName === 'captcha') {
      isValid = value === captchaText;
    }

    setValidation((prevValidation) => ({
      ...prevValidation,
      [fieldName]: isValid,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation before submitting
    Object.keys(formData).forEach((field) => {
      validateField(field, formData[field as keyof FormData]);
    });

    if (!Object.values(validation).every((valid) => valid)) {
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
      username: formData.username,
      password: formData.password,
      phoneNumber: formData.phoneNumber,
      countryCode: formData.countryCode,
    };

    sessionStorage.setItem('userSignupData', JSON.stringify(data));

    try {
      const response = await axios.post('http://localhost:8081/auth/signup', data, { withCredentials: true });
      if (response.data.message === 'OTP generated successfully') {
        setActiveStep(1);
        navigate('/ConfirmPhone');
      } else {
        alert('User already exists');
      }
    } catch (error) {
      console.error('Error creating account:', error);
      alert('Something went wrong. Please try again later.');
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