import { Alert, Snackbar, Typography } from "@mui/material";
import "react-toastify/dist/ReactToastify.css";
import styles from "./Login.module.css";
import logo from "../../common/assets/logo.png";
import Signin_image from "../../common/assets/Signin-image.png";
import useLogin from "./useLogin";
import TextInput from "../../common/ui/TextInput";
import PrimaryButton from "../../common/ui/PrimaryButton";

const Login = () => {
  const { username, password, handleCredentials, handleSubmit,snackbar,setSnackbar, } = useLogin();
  return (
    <div className={styles.signInContainer}>
      <div className={styles.leftContainer}>
        <div className={styles.loginLogo}>
          <img src={logo} width={40} alt="Panacea Infosec" />
          <Typography className={styles.logoText}>
            <strong>
              Panacea <span className={styles.infosec}>INFOSEC</span>
            </strong>
          </Typography>
        </div>
        <div className={styles.formCard}>
          <p>
            Don't have an account yet?{" "}
            <a href="/Signup">
              <strong>
                <u>Sign up now</u>
              </strong>
            </a>
          </p>

          <form className={styles.loginForm} onSubmit={handleSubmit}>
            <TextInput
              type="email"
              value={username}
              onChange={handleCredentials}
              placeholder="Enter your email"
              name="username"
              id="username"
              required
            />
            <TextInput
              type="password"
              value={password}
              onChange={handleCredentials}
              placeholder="Enter your password"
              name="password"
              id="password"
              required
            />

            <div className={styles.formFooter}>
              <div className={styles.rememberMeContainer}>
                <TextInput type="checkbox" />
                <span className={styles.rememberMeText}> Remember me</span>
              </div>
              <a href="#" className={styles.forgotPassword}>
                Forgot password?
              </a>
            </div>
            <PrimaryButton
              type="submit"
              children={"Login"}
              className={styles.loginButton}
            />
          </form>
        </div>
      </div>
      <div className={styles.rightContainer}>
        <img src={Signin_image} alt="Secure login illustration" />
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
  );
};

export default Login;
