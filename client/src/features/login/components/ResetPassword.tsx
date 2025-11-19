import { TextField } from "@mui/material";
import "react-toastify/dist/ReactToastify.css";
import styles from "./styles/ResetPassword.module.css";
import PrimaryButtonLogin from "../../../common/ui/PrimaryButtonLogin";
import LoginSignupLeftPage from "../../../common/component/LoginSignupLeftPage";
import useResetPassword from "./hooks/useResetPassword";
import logo from "../../../common/assets/LPlogo.png";

const ResetPassword = () => {
  const { tenantEmail, setTenantEmail, handleSubmit, validation } =
    useResetPassword();

  const isFormValid = tenantEmail.trim() !== "";
  return (
    <section>
      <div className={styles.mobileOnly}>
        <div className={styles.mobileLogoWrapper}>
          <img src={logo} alt="logo" className={styles.mobileLogo} />
        </div>
      </div>

      <div className={styles.resetContainer}>
        {/* Left Section */}
        <LoginSignupLeftPage />
        {/* Right Section */}
        <div className={styles.rightContainer}>
          <div className={styles.formContainerInner}>
            <div className={styles.formHeader}>
              <h2 className={styles.formTitle}>Reset password</h2>
              <p className={styles.formSubtitle}>
                Enter the email address associated with your account to get a
                link to reset your password
              </p>
            </div>

            {/* <form className={styles.loginForm} onSubmit={handleSubmit}> */}
            <form
              className={styles.loginForm}
              onSubmit={(e) => handleSubmit(e)}
            >
              <div className={styles.inputGroup}>
                <label className={styles.label} htmlFor="username">
                  Email
                </label>
                <TextField
                  type="email"
                  value={tenantEmail}
                  onChange={(e) => setTenantEmail(e.target.value)}
                  required
                  fullWidth
                  variant="outlined"
                  size="small"
                  error={!validation.tenantEmail}
                  placeholder="Enter your business email"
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
                  }}
                />
                {!validation.tenantEmail && (
                  <p className={styles.errorMessage}>
                    Please enter a valid business email address. Free email
                    services are not allowed.
                  </p>
                )}
              </div>
              <PrimaryButtonLogin type="submit" disabled={!isFormValid}>
                Send
              </PrimaryButtonLogin>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResetPassword;
