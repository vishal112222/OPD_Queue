import { useNavigate } from "react-router-dom";
import logo from "../../../common/assets/PI Logo 1.jpg";
import styles from "../styles/VerifyOtp.module.css";
import SignUpProgressBar from "../../../common/component/SignUpProgressBar";
import useVerifyOtp from "../hooks/useVerifyOtp";
import OtpCard from "./OtpCard";

const VerifyOtp = () => {
  const navigate = useNavigate();

  const {
    otp,
    errorMessage,
    handleChange,
    // handleKeyDown,
    handleVerifyOtp,
    handleResendOtp,
    handleMenuClose,
    otpConfirmationModal,
    activestepper,
  } = useVerifyOtp();

  return (
    <div className={styles.confirmPhoneContainer}>
      <div className={styles.headerContainer}>
        <div className={styles.progressHeader}>
          <div className={styles.confirmLogo}>
            <img className={styles.logo} src={logo} alt="Panacea Infosec" />
          </div>
        </div>
      </div>

      <SignUpProgressBar activeStep={activestepper} />
      <OtpCard
        title={
          activestepper === 2
            ? "Confirm your Email"
            : "Confirm your Phone number"
        }
        subtitle={
          activestepper === 2
            ? "We've sent a code to your email"
            : "Enter the 6-digit code we sent to your registered mobile number"
        }
        otp={otp}
        errorMessage={errorMessage}
        handleChange={handleChange}
        handleVerifyOtp={handleVerifyOtp}
        handleResendOtp={handleResendOtp}
        handleMenuClose={handleMenuClose}
        otpConfirmationModal={otpConfirmationModal}
        onCancel={() => navigate("/")}
      />
    </div>
  );
};

export default VerifyOtp;
