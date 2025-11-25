import { useNavigate, useSearchParams } from "react-router-dom";
import { useState } from "react";
import { resetPassowrd } from "../../../../api/auth";
import useAxios from "../../../../api/useAxios";

interface ValidationState {
  password: boolean;
  repeatPassword: boolean;
}

interface SuccessMessages {
  password: boolean;
}

const useUpdatePassword = () => {
  const navigate = useNavigate();
  const axiosInstance = useAxios();
    const [searchParams] = useSearchParams();

   const token = searchParams.get("token") || "";

  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showRepeatPassword, setShowRepeatPassword] = useState(false);

  // ✅ Validation state
  const [validation, setValidation] = useState<ValidationState>({
    password: true,
    repeatPassword: true,
  });

  // ✅ Success message like Signup page (green text)
  const [successMessages, setSuccessMessages] = useState<SuccessMessages>({
    password: false,
  });

  // ✅ Snackbar state
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  // ✅ Password validation function
  const validatePassword = (pass: string) => {
    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,14}$/;
    return passwordRegex.test(pass);
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);

    const isValid = validatePassword(value);
    setValidation((prev) => ({
      ...prev,
      password: isValid,
      repeatPassword: value === repeatPassword,
    }));

    setSuccessMessages((prev) => ({
      ...prev,
      password: isValid,
    }));
  };

  const handleRepeatPasswordChange = (value: string) => {
    setRepeatPassword(value);
    setValidation((prev) => ({
      ...prev,
      repeatPassword: value === password,
    }));
  };

  const handleTogglePassword = () => setShowPassword((prev) => !prev);
  const handleToggleRepeatPassword = () => setShowRepeatPassword((prev) => !prev);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const isValidPassword = validatePassword(password);
  const isMatch = password === repeatPassword;

  if (!isValidPassword || !isMatch) {
    setValidation({
      password: isValidPassword,
      repeatPassword: isMatch,
    });

    setSnackbar({
      open: true,
      message: "Please fix the validation errors.",
      severity: "error",
    });

    return;
  }

  try {
    const response = await resetPassowrd(axiosInstance, token, password);
    console.log("response check", response);

    setSnackbar({
      open: true,
      message: "Password updated successfully!",
      severity: "success",
    });

    // Redirect after short delay
    setTimeout(() => {
      navigate("/");
    }, 1200);

  } catch (error) {
    setSnackbar({
      open: true,
      message: "Failed to update password",
      severity: "error",
    });
      console.error("Error updating password:", error);
  }
};


  return {
    // Form values
    password,
    repeatPassword,

    // Setters
    setPassword: handlePasswordChange,
    setRepeatPassword: handleRepeatPasswordChange,

    // Validation & success messages
    validation,
    successMessages,

    // Password show/hide
    showPassword,
    showRepeatPassword,
    handleTogglePassword,
    handleToggleRepeatPassword,

    // Snackbar
    snackbar,
    setSnackbar,

    // Submit
    handleSubmit,
  };
};

export default useUpdatePassword;
