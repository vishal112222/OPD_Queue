import { IconButton, InputAdornment, TextField } from "@mui/material";
import "react-toastify/dist/ReactToastify.css";
import styles from "./styles/UpdatePassword.module.css";
import PrimaryButtonLogin from "../../../common/ui/PrimaryButtonLogin";
import LoginSignupLeftPage from "../../../common/component/LoginSignupLeftPage";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import useUpdatePassword from "./hooks/useUpdatePassword";
import logo from "../../../common/assets/LPlogo.png";

const UpdatePassword = () => {
  const {
    password,
    setPassword,
    repeatPassword,
    setRepeatPassword,
    validation,
    handleSubmit,
    showPassword,
    showRepeatPassword,
    successMessages,
    handleTogglePassword,
    handleToggleRepeatPassword,
  } = useUpdatePassword();

   const isFormValid =
  password.trim() !== "" &&
  repeatPassword.trim() !== "";

  return (
    <section>
      <div className={styles.mobileOnly}>
        <div className={styles.mobileLogoWrapper}>
          <img src={logo} alt="logo" className={styles.mobileLogo} />
        </div>
      </div>

      <div className={styles.UpdateContainer}>
        {/* Left Section */}
        <LoginSignupLeftPage />
        {/* Right Section */}
        <div className={styles.rightContainer}>
          <div className={styles.formContainerInner}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Update your password</h2>
              <p className={styles.formSubtitle}>
                Reset your new password here to access PI Digital Audit
                Platform.
              </p>
            </div>

            <form className={styles.loginForm} onSubmit={handleSubmit}>
              <div className={styles.inputGroup}>
                <label>Password</label>
                {/* <span className={styles.required}>*</span> */}
                <TextField
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setPassword(e.target.value)
                  }
                  placeholder="Enter 8–14 characters password"
                  required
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
                  error={!validation.password}
                />

                {!validation.password && (
                  <p className={styles.errorMessage}>
                    Password must contain uppercase, lowercase, numbers, and
                    special characters.
                  </p>
                )}
                {successMessages.password && (
                  <p className={styles.successMessage}>
                    Password meets the criteria of lowercase, uppercase, numbers
                    and special characters.
                  </p>
                )}

                <label>Repeat Password</label>
                {/* <span className={styles.required}>*</span> */}
                <TextField
                  type={showRepeatPassword ? "text" : "password"}
                  value={repeatPassword}
                  onChange={(e) => setRepeatPassword(e.target.value)}
                  placeholder="Re-enter your password"
                  required
                  variant="outlined"
                  size="small"
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      fontSize: "0.8rem",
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
                          onClick={handleToggleRepeatPassword}
                          edge="end"
                          sx={{ color: "#6B7280" }}
                        >
                          {showRepeatPassword ? (
                            <VisibilityOff fontSize="small" />
                          ) : (
                            <Visibility fontSize="small" />
                          )}
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                  error={!validation.repeatPassword}
                />
                {!validation.repeatPassword && (
                  <p className={styles.errorMessage}>Passwords do not match.</p>
                )}
              </div>

              <PrimaryButtonLogin type="submit" disabled={!isFormValid}>Send</PrimaryButtonLogin>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UpdatePassword;
