import { TextField } from "@mui/material";
import "react-toastify/dist/ReactToastify.css";
import styles from "./styles/ResetPassword.module.css";
import useLogin from "../useLogin";
import PrimaryButtonLogin from "../../../common/ui/PrimaryButtonLogin";
import LoginSignupLeftPage from "../../../common/component/LoginSignupLeftPage";
const ResetPassword = () => {
  const { username, handleCredentials, handleSubmit } = useLogin();
  return (
    <div className={styles.resetContainer}>
      {/* Left Section */}
      <LoginSignupLeftPage />
       {/* Right Section */}
      <div className={styles.rightContainer}>
        <div className={styles.formContainerInner}>
          <div className={styles.formHeader}>
            <h2 className={styles.formTitle}>Reset password</h2>
            <p className={styles.formSubtitle}>
              Enter the email address associated with your account to get a link to reset your password
            </p>
          </div>

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.inputGroup}>
              <label className={styles.label} htmlFor="username">
                Email
              </label>
              <TextField
                type="email"
                value={username}
                onChange={handleCredentials}
                name="username"
                id="username"
                required
                fullWidth
                variant="outlined"
                size="small"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    fontSize: "0.9375rem",
                    borderRadius: "0.5rem",
                    "& fieldset": {
                      borderColor: "#D1D5DB",
                    },
                    "&:hover fieldset": {
                      borderColor: "#9CA3AF",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: "#000000",
                      borderWidth: "1.5px",
                    },
                  },
                  "& .MuiInputBase-input::placeholder": {
                    color: "#9CA3AF",
                    opacity: 1,
                  },
                }}
              />
            </div>
            <PrimaryButtonLogin>Send</PrimaryButtonLogin>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ResetPassword;
