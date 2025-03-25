import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../redux/store";
import {
  updateField,
  validateField,
  generateCaptcha,
  togglePasswordVisibility,
  toggleRepeatPasswordVisibility,
  signupUser,
} from "../../redux/signupSlice";
import useAxios from "../../api/useAxios";
const useSignup = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const axiosInstance = useAxios();
  const handleCaptchaRefresh = () => dispatch(generateCaptcha());
 
  const {
    formData,
    validation,
    captchaText,
    showPassword,
    showRepeatPassword,
    activeStep,
    loading,
    error,
  } = useSelector((state: RootState) => state.signup as RootState["signup"]);
 
  useEffect(() => {
    dispatch(generateCaptcha());
  }, [dispatch]);
 
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    dispatch(updateField({ name: name as keyof typeof formData, value }));
    dispatch(validateField({ name, value }));
  };
 
  const handlePasswordVisibility = () => dispatch(togglePasswordVisibility());
  const handleRepeatPasswordVisibility = () =>
    dispatch(toggleRepeatPasswordVisibility());
 

  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
 
    Object.keys(formData).forEach((field) => {
      dispatch(
        validateField({
          name: field,
          value: String(formData[field as keyof typeof formData] ?? ""),
        })
      );
    });
 
    if (!Object.values(validation).every(Boolean)) {
      alert("Please fix the errors before submitting.");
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
 
    const resultAction = await dispatch(signupUser({ axiosInstance }));
    if (signupUser.fulfilled.match(resultAction)) {
      if (
        resultAction.payload.message ===
        "OTP sent to registered email and phone."
      ) {
        navigate("/verify-otp");
      }
    } else if (signupUser.rejected.match(resultAction)) {
      alert(resultAction.payload || "An error occurred during signup");
    }
  };
 
  return {
    formData,
    validation,
    showPassword,
    showRepeatPassword,
    captchaText,
    activeStep,
    loading,
    error,
    handleChange,
    handlePasswordVisibility,
    handleRepeatPasswordVisibility,
    handleCaptchaRefresh,
    handleSubmit,
  };
};
 
export default useSignup;