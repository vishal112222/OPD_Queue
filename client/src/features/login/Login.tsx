import React from "react";
import { useNavigate } from "react-router-dom";
import { Typography } from "@mui/material";
import styles from "./Login.module.css";
import logo from "../../common/assets/logo.png";
import Signin_image from "../../common/assets/Signin-image.png";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import useLogin from "./useLogin"; // Import the custom hook

const Login = () => {
  const navigate = useNavigate();
  const { username, password, message, showPassword, handleChange, handlePasswordVisibility, handleSubmit } =
    useLogin();
  const userMenu = useSelector((state: RootState) => state.login.userMenu);
  // const isAuthenticated = useSelector((state: RootState) => state.login.isAuthenticated);
  // const handleSubmit = () => {
  //  console.log("Crazy Rajdeep");

  // };
  return (
    <div className={styles["c_signin-container"]}>
      <div className={styles["c_left-container"]}>
        <div className={styles["c_logo"]}>
          <img src={logo} width={40} alt="Panacea Infosec" />
          <Typography className={styles["c_logo-text"]} style={{ fontWeight: "bold" }}>
            Panacea <strong className={styles["c_infosec"]}>INFOSEC</strong>
          </Typography>
        </div>

        {/* {!isAuthenticated ? ( */}
          <div className={styles["c_form-card"]}>
            <p>
              Don't have an account yet?{" "}
              <a href="/">
                <strong style={{ textDecoration: "underline", fontWeight: "700" }}>Sign up now</strong>
              </a>
            </p>
            <form className={styles["c_form"]} onSubmit={handleSubmit}>
              <input type="email" name="username" value={username} onChange={handleChange} placeholder="Email address" required />

              <div className={styles["c_password-input"]}>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={password}
                  onChange={handleChange}
                  placeholder="Password"
                  required
                />
                <button type="button" className={styles["c_toggle-password"]} onClick={handlePasswordVisibility}>
                  👁
                </button>
              </div>

              <div className={styles["c_form-footer"]}>
                <div className={styles["c_remember-me"]}>
                  <input type="checkbox" /> Remember me
                </div>
                <a href="#" className={styles["c_forgot-password"]}>
                  Forgot password?
                </a>
              </div>

              <button type="submit" className={styles["c_login-button"]}>
                Login
              </button>
            </form>
            {message && <p className={styles["c_message"]}>{message}</p>}
          </div>
        {/* ) : ( */}
          {/* <div className={styles["c_menu-card"]}>
            <h3>Welcome!</h3>
            <ul>
              {userMenu?.map((item) => (
                <li key={item.id}>
                  <a href={item.path}>
                    {item.icon} - {item.label} ({item.tooltip})
                  </a>
                </li>
              ))}
            </ul>
            <button className={styles["c_login-button"]} onClick={() => navigate(userMenu?.[0]?.path || "/")}>
              Go to Dashboard
            </button>
          </div>
        )} */}
      </div>

      <div className={styles["c_right-container"]}>
        <img src={Signin_image} alt="Secure login illustration" />
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;