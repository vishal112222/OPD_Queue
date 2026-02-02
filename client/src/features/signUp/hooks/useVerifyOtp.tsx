import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../api/useAxios";

const normalizeTenantId = (raw: string | null): string => {
  if (!raw) return "";

  // tenantId is stored as JSON.stringify(response.data.tenantId)
  // so raw can be: "\"<id>\"" OR "<id>" depending on previous code.
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed === "string") return parsed;
    if (parsed && typeof parsed === "object") {
      // defensive: support shapes like { tenantId: "..." } or { id: "..." }
      const fromObj =
        (parsed as any).tenantId ?? (parsed as any).id ?? (parsed as any)._id;
      if (typeof fromObj === "string") return fromObj;
    }
  } catch {
    // ignore
  }

  return raw;
};

const isValidObjectId = (value: string) => /^[a-fA-F0-9]{24}$/.test(value);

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
  // Backend currently sends OTP via email; keep UI aligned with that step.
  const [activestepper] = useState(2);

  useEffect(() => {
    const normalized = normalizeTenantId(localStorage.getItem("tenantId"));
    setTenantIdVerify(normalized);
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

    if (!isValidObjectId(tenantIdVerify)) {
      toast.error("Invalid tenant id. Please re-register and try again.");
      console.error("Invalid tenantId in storage:", tenantIdVerify);
      return;
    }

    const enteredOtp = otp.join("");
    try {
      setIsLoading(true);
      setErrorMessage("");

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
      setErrorMessage("Invalid or expired OTP. Please try again.");
      setAttempts((prev) => prev - 1);
      console.error("Error verifying otp: ", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      if (!isValidObjectId(tenantIdVerify)) {
        toast.error("Invalid tenant id. Please re-register and try again.");
        console.error("Invalid tenantId in storage:", tenantIdVerify);
        return;
      }

      console.log("Resending OTP...");
      const response = await axiosInstance.post(
        "/api/auth/resend-otp",
        { tenantId: tenantIdVerify, resendFor: "Email" },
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
