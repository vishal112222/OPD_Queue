import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { RootState, AppDispatch } from "../../redux/store";
import {
  updateField,
  validateField,
  togglePasswordVisibility,
  toggleRepeatPasswordVisibility,
  generateCaptcha,
  setActiveStep,
} from "../../redux/signupSlice";
import styles from "./Signup.module.css";
import Typography from "@mui/material/Typography";
import logo from "../../common/assets/logo.png";
import Progressbar from "../../common/component/ProgressBar";

const Signup = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { formData, validation, showPassword, showRepeatPassword, captchaText, activeStep } = useSelector(
    (state: RootState) => state.signup
  );

  useEffect(() => {
    dispatch(generateCaptcha());
  }, [dispatch]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
  const { name, value } = e.target;
  dispatch(updateField({ name, value }));
  dispatch(validateField({ name, value }));
};

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = Object.values(validation).every(Boolean);
    if (!isValid) {
      alert("Please fix the errors before submitting.");
      return;
    }

    if (formData.password !== formData.repeatPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (formData.captcha !== captchaText) {
      alert("Captcha does not match!");
      return;
    }

    sessionStorage.setItem("userSignupData", JSON.stringify(formData));
    dispatch(setActiveStep(1));
    navigate("/ConfirmPhone");
  };

  return (
    <div className={styles["a_create-account-container"]}>
      {/* Header Section */}
      <div className={styles["header-container"]}>
        <div className={styles["a_progress-header"]}>
          <div className={styles["a_logo"]}>
            <img src={logo} alt="Panacea Infosec" />
            <Typography>
              <span className={styles["a_logo-text"]}>
                Panacea <strong className={styles["a_infosec"]}>INFOSEC</strong>
              </span>
            </Typography>
          </div>
          <div className={styles["progressbar"]}>
            <Progressbar activeStep={activeStep} />
          </div>
        </div>
      </div>

      {/* Main Form Section */}
      <main className={styles["a_main-content"]}>
        <div className={styles["a_form-card"]}>
          <div className={styles["a_form-text"]}>
            <h3>Create your Digital Audit account</h3>
            <p>to continue to PanaceaInfosec Digital Audit product</p>
          </div>

          {/* Form */}
          <form className={styles["a_form"]} onSubmit={handleSubmit}>
            {/* Username Field */}
            <label>
              Username <span className={styles["a_required"]}>*</span>
              <input
                type="email"
                name="username"
                value={formData.username}
                onChange={handleChange}
                placeholder="Enter your business email here"
                required
                style={{
                  fontSize: "10px",
                  borderColor: validation.username ? "initial" : "red"
                }}
              />{!validation.username && (
                <p style={{ color: "red", fontSize: "10px" }}>
                  Please enter a valid business email address. Free email services
                  (like Gmail, Outlook, etc.) are not allowed.
                </p>
              )}{validation.username && formData.username && (
                <p style={{ color: "green", fontSize: "10px" }}>
                  This is your username for login credentials.
                </p>
              )}
            </label>

            {/* Password Field */}
            <label>
              Password <span className={styles["a_required"]}>*</span>
              <div className={styles["a_password-input"]}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter 8-14 characters password"
                  required
                  style={{
                    fontSize: "10px",
                    borderColor: validation.password ? "initial" : "red",
                  }}
                />
                <button type="button"
                  className={styles["a_toggle-password"]}
                  onClick={() => dispatch(togglePasswordVisibility())}>
                  👁
                </button>
              </div>
              {!validation.password && (
                <p style={{ color: "red", fontSize: "10px"}}>
                  Try again. Password does not meet the criteria of uppercase,
                  lowercase, number, special character.
                </p>
              )}
              {validation.password && formData.password && (
                <p style={{ color: "green", fontSize: "10px" }}>
                  Password meets the criteria of lowercase, uppercase, numbers, and
                  special characters.
                </p>
              )}
            </label>

            {/* Repeat Password Field */}
            <label>
              Repeat Password <span className={styles["a_required"]}>*</span>
              <div className={styles["a_password-input"]}>
                <input
                  type={showRepeatPassword ? "text" : "password"}
                  name="repeatPassword"
                  value={formData.repeatPassword}
                  onChange={handleChange}
                  placeholder="Re-enter your password"
                  required
                  style={{
                    fontSize: "10px",
                    borderColor: validation.repeatPassword ? "initial" : "red",
                  }}
                />
                <button type="button"
                  className={styles["a_toggle-password"]}
                  onClick={() => dispatch(toggleRepeatPasswordVisibility())}>
                  👁
                </button>
              </div>
              {!validation.repeatPassword && (
                <p style={{ color: "red", fontSize: "10px" }}>
                  Passwords do not match.
                </p>
              )}
              {validation.repeatPassword && formData.repeatPassword && (
                <p style={{ color: "green", fontSize: "10px" }}>
                  Passwords match.
                </p>
              )}
            </label>

            {/* Phone Number Field */}
            <label>
              Phone number <span className={styles["a_required"]}>*</span>
              <div className={styles["a_phone-input"]}>
                <select
                  name="countryCode"
                  value={formData.countryCode}
                  onChange={handleChange}
                  required
                  style={{
                    border: "1px solid #ccc",
                    borderRadius: "5px",
                    width: "20%",
                    fontSize: "10px",
                    borderColor: "black",
                    backgroundColor: "#ffffff",
                  }}
                // className={styles["a_country-code"]}
                >
                  <option value="+91">+91</option>
                  <option value="+1">+1</option>
                </select>
                <input
                  type="text"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  placeholder="Enter your 10-digit number"
                  required
                  style={{
                    margin: "5px",
                    border: "1px solid #ccc",
                    width: "80%",
                    borderRadius: "5px",
                    fontSize: "10px",
                    borderColor: validation.phoneNumber ? "initial" : "red"
                  }}
                />
                {!validation.phoneNumber && (
                  <p
                    style={{
                      color: "red",
                      fontSize: "10px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    Try again. The Phone number provided is not a 10-digit number.
                  </p>
                )}
              </div>
            </label>

            <label style={{ width: "65%" }}>
              Enter Captcha <span className={styles["a_required"]}>*</span>
              <div className={styles["a_captcha-container"]}>
                {/* Displaying the CAPTCHA text */}
                <input
                  type="text"
                  name="captcha"
                  value={formData.captcha}
                  onChange={handleChange}
                  placeholder="Enter Captcha"
                  required
                  style={{ fontSize: "10px", borderColor: validation.captcha ? "initial" : "red" }}
                />

                <div className={styles["a_captcha-text"]}>{captchaText}</div>
              
                <button type="button" onClick={() => dispatch(generateCaptcha())}>
                  ⟳
                </button>
              </div>
              {!validation.captcha && (
                <p style={{ color: "red", fontSize: "10px" }}>
                  Try again. Please complete the Captcha correctly to verify you are
                  not a robot.
                </p>
              )}
            </label>

            <button type="submit" className={styles["a_create-account-button"]}>
              Create account
              </button>
          </form>
            
            {/* Sign-in Link */}
          <p className={styles["a_signin-link"]}>
            Already have an account? <a href="/Login">Sign-in</a>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Signup;
