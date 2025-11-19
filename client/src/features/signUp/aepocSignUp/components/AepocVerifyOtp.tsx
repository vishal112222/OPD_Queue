import { useNavigate } from "react-router-dom";
import logo from "../../../../common/assets/PI Logo 1.jpg";
import styles from "../../styles/VerifyOtp.module.css";
import useAepocVerifyOtp from "./useAepocVerifyOtp";
import AepocOtpCard from "./AepocOtpCard";

const AepocVerifyOtp = () => {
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
  } = useAepocVerifyOtp();

  return (
    <div className={styles.confirmPhoneContainer}>
      <div className={styles.headerContainer}>
        <div className={styles.progressHeader}>
          <div className={styles.confirmLogo}>
            <img className={styles.logo} src={logo} alt="Panacea Infosec" />
          </div>
        </div>
      </div>

      <AepocOtpCard
        title="Confirm your Phone number"
        subtitle="Enter the 6-digit code we sent to +9199********"
        otp={otp}
        errorMessage={errorMessage}
        handleChange={handleChange}
        handleVerifyOtp={handleVerifyOtp}
        handleResendOtp={handleResendOtp}
        handleMenuClose={handleMenuClose}
        otpConfirmationModal={otpConfirmationModal}
        onCancel={() => navigate("/aepoc-login")}
      />
    </div>
  );
};

export default AepocVerifyOtp;
