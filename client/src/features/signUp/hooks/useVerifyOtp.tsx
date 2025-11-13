import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../api/useAxios";

const useVerifyOtp = () => {
  const navigate = useNavigate();
  const axiosInstance = useAxios();
  const [otpConfirmationModal, setOtpConfirmationModal] = useState(false);
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [isOtpComplete, setIsOtpComplete] = useState(false);
  const [attempts, setAttempts] = useState(3);
  const [errorMessage, setErrorMessage] = useState("");
  const [timer, setTimer] = useState(60);
  const [isResendDisabled, setIsResendDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [tenantIdVerify, setTenantIdVerify] = useState("");
  const [activestepper, setActivestepper] = useState(1);

  useEffect(() => {
    setTenantIdVerify(JSON.parse(localStorage.getItem("tenantId") || "null"));
  }, []);

  const handleMenuopen = () => {
    setOtpConfirmationModal(true);
  };

  const handleMenuClose = () => {
    setOtpConfirmationModal(false);
  };

  useEffect(() => {
    setIsResendDisabled(true);
    setTimer(60);
  }, []);

  useEffect(() => {
    setIsOtpComplete(otp.every((digit) => digit !== ""));
  }, [otp]);

  useEffect(() => {
    if (timer > 0 && isResendDisabled) {
      const interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else if (timer === 0) {
      setIsResendDisabled(false);
    }
  }, [timer, isResendDisabled]);

  useEffect(() => {
    if (attempts <= 0) {
      toast.error("Too many failed attempts. Redirecting to signup.");
      navigate("/");
    }
  }, [attempts, navigate]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement> | string,
    index: number
  ) => {
    // check if caller passed just a string (from UI) or event
    const value = typeof e === "string" ? e : e.target.value;

    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // ✅ MOVE TO NEXT INPUT BOX AUTOMATICALLY
    if (value && index < 5) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`)?.focus();
    }
  };

  const handleVerifyOtp = async () => {
    if (!otp || !isOtpComplete) {
      toast.error("Please enter the full OTP.");
      return;
    }

    const enteredOtp = otp.join("");

    // ✅ HARD CODED OTP FOR PHONE -> EMAIL STEP FLOW
    if (enteredOtp === "123456") {
      if (activestepper === 1) {
        toast.success("Phone verified successfully ✅");
        setActivestepper(2);
        setOtp(Array(6).fill(""));
        return;
      }

      if (activestepper === 2) {
        toast.success("Email verified successfully ✅");
        handleMenuopen(); // Open confirmation modal
        return;
      }
    }

    // ✅ IF HARD CODED OTP FAILS → CONTINUE TO API VERIFICATION
    try {
      setIsLoading(true);

      const response = await axiosInstance.post(
        "/api/auth/verify-otp",
        {
          phoneOtp: enteredOtp,
          tenantId: tenantIdVerify,
        },
        { withCredentials: true }
      );

      if (
        response.data.message ===
        "OTP verified, Check email for Login credentials."
      ) {
        toast.success("OTP verified successfully.");
        handleMenuopen();
      } else {
        toast.error("Incorrect OTP.");
        setErrorMessage("Incorrect OTP.");
        setAttempts((prev) => prev - 1);
      }
    } catch (error) {
      // toast.error("OTP is invalid or has expired");
      setErrorMessage("Invaild OTP provided, please try again.");
      setAttempts((prev) => prev - 1);
      console.error("Error verifying otp: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      console.log("Resending OTP...");
      const response = await axiosInstance.post(
        "/api/auth/resend-otp",
        { tenantId: tenantIdVerify, resendFor: "Mobile" },
        { withCredentials: true }
      );

      if (response.data.message === "OTP resent succesfully") {
        toast.success("New OTP sent successfully!");
        setOtp(Array(6).fill(""));
        setIsResendDisabled(true);
        setTimer(60);
      }
    } catch (error) {
      console.error("Error resending OTP:", error);
      toast.error("Failed to resend OTP. Please try again.");
    }
  };

  return {
    otp,
    isOtpComplete,
    attempts,
    errorMessage,
    timer,
    isResendDisabled,
    isLoading,
    handleChange,
    handleKeyDown,
    handleVerifyOtp,
    handleResendOtp,
    handleMenuopen,
    handleMenuClose,
    activestepper,
    otpConfirmationModal,
  };
};

export default useVerifyOtp;
