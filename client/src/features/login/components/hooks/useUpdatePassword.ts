import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface ValidationState {
  password: boolean;
  repeatPassword: boolean;
}

interface SuccessMessages {
  password: boolean;
}

const useUpdatePassword = () => {
  const navigate = useNavigate();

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

  // ✅ Toggle password visibility
  const handleTogglePassword = () => setShowPassword((prev) => !prev);
  const handleToggleRepeatPassword = () => setShowRepeatPassword((prev) => !prev);

  const handleSubmit = (e: React.FormEvent) => {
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

    // ✅ If successful update
    setSnackbar({
      open: true,
      message: "Password updated successfully!",
      severity: "success",
    });

    // Redirect after short delay
    setTimeout(() => {
      navigate("/");
    }, 1200);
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
