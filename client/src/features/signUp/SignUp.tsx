import { useDispatch } from "react-redux";
import {
  generateCaptcha
} from "../../redux/signupSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import useSignup from "./useSignup";
import Progressbar from "../../common/component/ProgressBar";
import Typography from "@mui/material/Typography";
import logo from "../../common/assets/logo.png";
import styles from "./Signup.module.css";
import TextInput from "../../common/ui/TextInput";
import PrimaryButton from "../../common/ui/PrimaryButton";

const Signup = () => {
  const dispatch = useDispatch();
  const {
    formData,
    validation,
    captchaText,
    handleChange,
    handleSubmit,
  } = useSignup();
  const { activeStep } = useSelector((state: RootState) => state.signup);

  return (
    <div className={styles.createAccounContainer}>
      {/* Header Section */}
      <div className={styles.headerContainer}>
        <div className={styles.progressHeader}>
          <div className={styles.signupLogo}>
            <img src={logo} alt="Panacea Infosec" />
            <Typography>
              <span className={styles.logoText}>
                Panacea <strong className={styles.infosec}>INFOSEC</strong>
              </span>
            </Typography>
          </div>
          <div className={styles.progressbar}>
            <Progressbar activeStep={activeStep} />
          </div>
        </div>
      </div>

      {/* Main Form Section */}
      <main className={styles.mainContent}>
        <div className={styles.formCard}>
          <div className={styles.formText}>
            <h3>Create your Digital Audit account</h3>
            <p>to continue to PanaceaInfosec Digital Audit product</p>
          </div>

          {/* Form */}
          <form className={styles.form} onSubmit={handleSubmit}>
            {/* Username Field */}
            <label>
              Username <span className={styles.required}>*</span>
              <TextInput
                type="email"
                name="tenantEmail"
                value={formData.tenantEmail}
                placeholder="Enter your business email here"
                onChange={(e) => handleChange(e)}
                required={true}
                error={validation.tenantEmail ? false : true}
              />
              {!validation.tenantEmail && (
                <p className={styles.errorMessage}>
                  Please enter a valid business email address. Free email
                  services (like Gmail, Outlook, etc.) are not allowed.
                </p>
              )}
              {validation.tenantEmail && formData.tenantEmail && (
                <p className={styles.successMessage}>
                  This is your username for login credentials.
                </p>
              )}
            </label>

            {/* Password Field */}
            <label>
              Password <span className={styles.required}>*</span>
              <TextInput
                type="password"
                name="password"
                value={formData.password}
                onChange={(e) => handleChange(e)}
                placeholder="Enter 8-14 characters password"
                required={true}
                error={validation.password ? false : true}
              />
              {!validation.password && (
                <p className={styles.errorMessage}>
                  Try again. Password does not meet the criteria of uppercase,
                  lowercase, number, special character.
                </p>
              )}
              {validation.password && formData.password && (
                <p className={styles.successMessage}>
                  Password meets the criteria of lowercase, uppercase, numbers,
                  and special characters.
                </p>
              )}
            </label>

            {/* Repeat Password Field */}
            <label>
              Repeat Password{" "}
              <span className={styles.a_required} style={{ color: "red" }}>
                *
              </span>
                <TextInput type="password" name="repeatPassword"
                  value={formData.repeatPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required={true}  
                  error={validation.repeatPassword ? false : true}
                   />
              {!validation.repeatPassword && (
                <p className={styles.errorMessage}>
                  Passwords do not match.
                </p>
              )}
              {validation.repeatPassword && formData.repeatPassword && (
                <p className={styles.successMessage}>
                  Passwords match.
                </p>
              )}
            </label>

            {/* Phone Number Field */}
            <label>
              Phone number{" "}
              <span className={styles.required}>
                *
              </span>
              <div className={styles.phoneInput}>
                <select
                  className={styles.phoneInputSelect}
                  name="tenantPhoneCountryCode"
                  value={formData.tenantPhoneCountryCode}
                  onChange = {handleChange}
                  required
                >
                  <option value="91">+91</option>
                  <option value="1">+1</option>
                </select>
                <TextInput 
                type="number"
                name="tenantPhone"
                value={formData.tenantPhone}
                onChange={handleChange}
                placeholder="Enter your 10-digit number"
                required={true}
                />
                 </div>
                {!validation.tenantPhone && (
                  <p
                    className={styles.errorMessage}
                  >
                    Try again. The Phone number provided is not a 10-digit
                    number.
                  </p>
                )}
             
            </label>

            <label style={{ width: "65%" }}>
              Enter Captcha{" "}
              <span className={styles.required} style={{ color: "red" }}>
                *
              </span>
              <div className={styles.captchaContainer}>
                <TextInput
                type="text"
                name="captcha"
                value={formData.captcha}
                onChange={handleChange}
                placeholder="Enter Captcha"
                required={true}
                />

                <div className={styles.captchaText}>{captchaText}</div>

                <button
                  type="button"
                  onClick={() => dispatch(generateCaptcha())}
                >
                  ⟳
                </button>
              </div>
              {!validation.captcha && (
                <p style={{ color: "red", fontSize: "10px" }}>
                  Try again. Please complete the Captcha correctly to verify you
                  are not a robot.
                </p>
              )}
            </label>

              <PrimaryButton type="submit" children="Create Account" />
          </form>

          {/* Sign-in Link */}
          <p className={styles.signInLink}>
            Already have an account? <a href="/">Sign-in</a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Signup;
