import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface ValidationState {
  tenantEmail: boolean;
}

const useResetPassword = () => {
  const navigate = useNavigate();

  const [tenantEmail, setTenantEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const [validation, setValidation] = useState<ValidationState>({
    tenantEmail: true,
  });

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "warning" | "info",
  });

  // ✅ Email validation function (same rule as signup)
  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const personalDomains = [
      "gmail.com",
      "yahoo.com",
      "hotmail.com",
      "outlook.com",
      "aol.com",
      "protonmail.com",
      "icloud.com",
      "zoho.com",
    ];

    if (!emailRegex.test(email)) return false;

    const domain = email.split("@")[1].toLowerCase();
    return !personalDomains.includes(domain);
  };

  const handleEmailChange = (value: string) => {
    setTenantEmail(value);

    const isValid = validateEmail(value);
    setValidation((prev) => ({
      ...prev,
      tenantEmail: isValid,
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const isValidEmail = validateEmail(tenantEmail);

    if (!isValidEmail) {
      setValidation({ tenantEmail: false });
      setSnackbar({
        open: true,
        message: "Please enter a valid business email address.",
        severity: "error",
      });
      return;
    }

    setLoading(true);

    try {
      // 👉 If API exists, replace here:
      // await sendResetPasswordEmail(tenantEmail);

      setSnackbar({
        open: true,
        message: "Reset link sent to your email!",
        severity: "success",
      });

      setTimeout(() => {
        navigate("/update-password");
      }, 1200);
    } catch (err) {
      if (err instanceof Error) {
        setSnackbar({
          open: true,
          message:
            err.message || "Something went wrong. Please try again later.",
          severity: "error",
        });
      } else {
        setSnackbar({
          open: true,
          message: "Something went wrong. Please try again later.",
          severity: "error",
        });
      }
    }
  };

  return {
    tenantEmail,
    setTenantEmail: handleEmailChange,
    handleSubmit,
    validation,
    snackbar,
    setSnackbar,
    loading,
  };
};

export default useResetPassword;
