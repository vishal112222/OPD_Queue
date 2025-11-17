import useSignup from "./useSignup";
import styles from "./styles/Signup.module.css";
import ReplayIcon from "@mui/icons-material/Replay";
import {
  Alert,
  IconButton,
  InputAdornment,
  Snackbar,
  TextField,
} from "@mui/material";
import PrimaryButtonSignup from "../../common/ui/PrimaryButtonSignup";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import LoginSignupLeftPage from "../../common/component/LoginSignupLeftPage";
import logo from "../../common/assets/LPlogo.png";

const Signup = () => {
  const {
    userName,
    setUserName,
    tenantEmail,
    setTenantEmail,
    password,
    setPassword,
    repeatPassword,
    setRepeatPassword,
    tenantPhone,
    setTenantPhone,
    tenantPhoneCountryCode,
    setTenantPhoneCountryCode,
    captcha,
    setCaptcha,
    validation,
    captchaText,
    handleSubmit,
    generateCaptcha,
    showPassword,
    showRepeatPassword,
    successMessages,
    snackbar,
    setSnackbar,
    handleTogglePassword,
    handleToggleRepeatPassword,
  } = useSignup();

   const isFormValid =
  userName.trim() !== "" &&
  tenantEmail.trim() !== "" &&
  password.trim() !== "" &&
  repeatPassword.trim() !== "" &&
  tenantPhone.trim() !== "" &&
  captcha.trim() !== "" ;

  

  return (
    <section>
      <div className={styles.mobileOnly}>
        <div className={styles.mobileLogoWrapper}>
          <img src={logo} alt="logo" className={styles.mobileLogo} />
        </div>
      </div>

      <div className={styles.createAccounContainer}>
        <LoginSignupLeftPage />

        {/* Main Form Section */}
        <main className={styles.mainContent}>
          <div className={styles.formCard}>
            <div className={styles.formText}>
              <h3>Create your Digital Audit account</h3>
              <p>Welcome! Please enter your details.</p>
            </div>

            {/* Form */}
            <form className={styles.form} onSubmit={handleSubmit}>
              <label>
                Name
                {/* <span className={styles.required}>*</span> */}
                <TextField
                  type="text"
                  value={userName}
                  placeholder="Enter your name"
                  onChange={(e) => setUserName(e.target.value)}
                  fullWidth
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
                  error={!validation.tenantName}
                />
                {!validation.tenantName && (
                  <p className={styles.errorMessage}>
                    Please enter your full name.
                  </p>
                )}
              </label>

              <label>Username</label>
              {/* <span className={styles.required}>*</span> */}
              <TextField
                type="email"
                value={tenantEmail}
                placeholder="Enter your business email here"
                onChange={(e) => setTenantEmail(e.target.value)}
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
                error={!validation.tenantEmail}
              />
              {!validation.tenantEmail && (
                <p className={styles.errorMessage}>
                  Please enter a valid business email address. Free email
                  services (like Gmail, Outlook, etc.) are not allowed.
                </p>
              )}
              {successMessages.email && (
                <p className={styles.successMessage}>
                  This is your username for login credentials.
                </p>
              )}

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

              <label>
                Phone number
                {/* <span className={styles.required}>*</span> */}
              </label>
              <div className={styles.phoneInput}>
                <select
                  className={styles.phoneInputSelect}
                  value={tenantPhoneCountryCode}
                  onChange={(e) => setTenantPhoneCountryCode(e.target.value)}
                  required
                >
                  <option value="91">+91</option>
                  <option value="1">+1</option>
                </select>

                <TextField
                  type="text"
                  value={tenantPhone}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    if (val.length <= 10) {
                      setTenantPhone(val);
                    }
                  }}
                  placeholder="Enter your 10-digit number"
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
                  error={!validation.tenantPhone}
                />
              </div>
              {!validation.tenantPhone && (
                <p className={styles.errorMessage}>
                  Enter a valid 10-digit phone number.
                </p>
              )}

              <label>
                Enter Captcha
                {/* <span className={styles.required}>*</span> */}
                <div className={styles.captchaContainer}>
                  <TextField
                    type="text"
                    value={captcha}
                    className={styles.captchaTextBox}
                    onChange={(e) => setCaptcha(e.target.value)}
                    placeholder="Enter Captcha"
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
                    error={!validation.captcha}
                  />

                  <div
                    className={styles.captchaText}
                    onCopy={(e) => e.preventDefault()}
                    onContextMenu={(e) => e.preventDefault()}
                  >
                    {captchaText}
                  </div>

                  <button
                    type="button"
                    onClick={generateCaptcha}
                    className={styles.refreshCaptcha}
                  >
                    <ReplayIcon sx={{ fontSize: "medium" }} />
                  </button>
                </div>
                {!validation.captcha && (
                  <p className={styles.errorMessage}>
                    Please complete the Captcha correctly to verify you are not
                    a robot.
                  </p>
                )}
              </label>

              <PrimaryButtonSignup type="submit" disabled={!isFormValid}>Continue</PrimaryButtonSignup>
            </form>

            {/* Sign-in Link */}
            <p className={styles.signInLink}>
              Already have an account? <a href="/">Log in</a>
            </p>
          </div>
        </main>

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

export default Signup;
