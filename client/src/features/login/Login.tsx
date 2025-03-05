import { Typography } from "@mui/material";
import styles from "./Login.module.css";
import logo from "../../common/assets/logo.png";
import Signin_image from "../../common/assets/Signin-image.png";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import useLogin from "./useLogin"; 
import TextInput from "../../common/ui/TextInput";

const Login = () => {
  const { username, password, handleChange, handleSubmit } =
    useLogin();
  return (
    <div className={styles["c_signin-container"]}>
      <div className={styles["c_left-container"]}>
        <div className={styles["c_logo"]}>
          <img src={logo} width={40} alt="Panacea Infosec" />
          <Typography className={styles["c_logo-text"]}>
            <strong>
              {" "}
              Panacea <span className={styles["c_infosec"]}>INFOSEC</span>
            </strong>
          </Typography>
        </div>
        <div className={styles["c_form-card"]}>
          <p>
            Don't have an account yet?{" "}
            <a href="/Signup">
              <strong
                style={{ textDecoration: "underline", fontWeight: "700" }}
              >
                Sign up now
              </strong>
            </a>
          </p>

          <form className={styles["c_form"]} onSubmit={handleSubmit}>
           
            <TextInput type="email" value={username} onChange={handleChange} placeholder="Enter your email"
  name="username"
  id="username"
  required />
            <TextInput type="password" value={password} onChange={handleChange} placeholder="Enter your password"
  name="password"
  id="password"
  required />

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
        </div>
      </div>
      <div className={styles["c_right-container"]}>
        <img src={Signin_image} alt="Secure login illustration" />
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
