import {
  Alert,
  Snackbar,
  TextField,
  IconButton,
  InputAdornment,
} from "@mui/material";
import "react-toastify/dist/ReactToastify.css";
import styles from "./Login.module.css";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import useLogin from "./useLogin";
import PrimaryButtonLogin from "../../common/ui/PrimaryButtonLogin";
import LoginSignupLeftPage from "../../common/component/LoginSignupLeftPage";
import logo from "../../common/assets/LPlogo.png";
import { validateEmail } from "../../common/utilities/validateEmail";

const Login = () => {
  const {
    username,
    password,
    showPassword,
    handleCredentials,
    handleSubmit,
    snackbar,
    setSnackbar,
    handleTogglePassword,
  } = useLogin();

  const isFormValid = username.trim() !== "" && password.trim() !== "";

  return (
    <section>
      <div className={styles.mobileOnly}>
        <div className={styles.mobileLogoWrapper}>
          <img src={logo} alt="logo" className={styles.mobileLogo} />
        </div>
      </div>

      <div className={styles.signInContainer}>
        {/* Left Section */}
        <LoginSignupLeftPage />

        {/* Right Section */}
        <div className={styles.rightContainer}>
          <div className={styles.formContainerInner}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Log in to your account</h2>
              <p className={styles.formSubtitle}>
                Welcome! Please enter your details.
              </p>
            </div>

            <form className={styles.loginForm} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="username">
                  Company email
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
                  error={username.length > 0 && !validateEmail(username)}
                  helperText={
                    username.length > 0 && !validateEmail(username)
                      ? "Enter a valid company email"
                      : ""
                  }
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

              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="password">
                  Password
                </label>
                <TextField
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={handleCredentials}
                  name="password"
                  id="password"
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
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          onClick={handleTogglePassword}
                          edge="end"
                          sx={{ color: "#6B7280" }}
                        >
                          {showPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              </div>

              <a href="/reset-password/" className={styles.forgotPassword}>
                Forgot password ?
              </a>

              <PrimaryButtonLogin type="submit" disabled={!isFormValid}>
                Log in
              </PrimaryButtonLogin>

              <p className={styles.signupText}>
                Don't have an account?{" "}
                <a href="/Signup" className={styles.signupLink}>
                  Sign up
                </a>
              </p>
            </form>
          </div>
        </div>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: "100%" }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </div>
    </section>
  );
};

export default Login;
