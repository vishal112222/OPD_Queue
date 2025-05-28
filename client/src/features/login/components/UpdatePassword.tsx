import { Typography ,TextField,IconButton, InputAdornment} from "@mui/material";
import "react-toastify/dist/ReactToastify.css";
import styles from "../Login.module.css";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import Sign_in_image from "../../../common/assets/Sign_in_image.png";
import useLogin from "../useLogin";
import PrimaryButtonLogin from "../../../common/ui/PrimaryButtonLogin";
const UpdatePassword = () => {
    const { password,showPassword,handleTogglePassword, handleCredentials, handleSubmit} = useLogin();
    return (
      <div className={styles.signInContainer}>
        <div className={styles.leftContainer}>
        <img src={Sign_in_image} alt="Secure login illustration" className={styles.backgroundImage} />
        <div className={styles.overlayFormCard}>
        <Typography variant="h3" fontWeight="600" gutterBottom>
           Update Password
         </Typography>
         <Typography variant="body2" mb={2} color="#555">
          Reset your new password here to access PI Digital Audit Platform
         </Typography>
            <form className={styles.loginForm} onSubmit={handleSubmit}>
            <div className={styles.credentialsGroup}>
            <Typography variant="subtitle2" >
              New Password*
            </Typography>
            <TextField
              type="password"
              value={password}
              onChange={handleCredentials}
              placeholder="Enter your password here"
              name="password"
              id="password"
              required
              fullWidth
              variant="outlined"
            />
            <Typography variant="subtitle2" >
              Confirm Password*
            </Typography>
            <TextField
              type={showPassword ? "password":"text"}
              value={password}
              onChange={handleCredentials}
              placeholder="Enter your password here"
              name="password"
              id="password"
              required
              fullWidth
              variant="outlined"
              InputProps={{
                endAdornment: (
                    <InputAdornment position="end">
                    <IconButton onClick={handleTogglePassword} edge="end">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                    </InputAdornment>
                     ),
            }}
            />
            </div>
            <PrimaryButtonLogin
              type="submit"
              children={"Login"}
              className={styles.loginButton} 
            />
            </form>
            </div>
        </div>
      </div>
    );
  };
  
  export default UpdatePassword;
  