import { ToastContainer } from "react-toastify";
import styles from "../../styles/OtpCard.module.css";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import Confirmation from "../../components/Confirmation";

interface OtpCardProps {
  title: string;
  subtitle: string;
  otp: string[];
  errorMessage?: string;
  handleChange: (value: string, index: number) => void;
  handleVerifyOtp: () => void;
  handleResendOtp: () => void;
  handleMenuClose: () => void;
  otpConfirmationModal: boolean;
  onCancel: () => void;
}

const AepocOtpCard = ({
  title,
  subtitle,
  otp,
  errorMessage,
  handleChange,
  handleVerifyOtp,
  handleResendOtp,
  handleMenuClose,
  otpConfirmationModal,
  onCancel,
}: OtpCardProps) => {
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const navigate = useNavigate();

  return (
    <div className={styles.cardWrapper}>
      <main className={styles.mainContent}>
        <div className={styles.verificationCardContent}>
          <div className={styles["otp-container"]}>
            <h3 className={styles["otp-title"]}>{title}</h3>
            <p className={styles["otp-subtitle"]}>{subtitle}</p>

            <div className={styles["otp-input-wrapper"]}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => el && (inputRefs.current[index] = el)}
                  value={digit}
                  maxLength={1}
                  className={`${styles["otp-input"]} ${
                    errorMessage && index === otp.length - 1
                      ? styles["error"]
                      : ""
                  }`}
                  onChange={(e) => {
                    handleChange(e.target.value, index);
                    if (
                      e.target.value !== "" &&
                      index < inputRefs.current.length - 1
                    ) {
                      inputRefs.current[index + 1]?.focus();
                    }
                  }}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
            </div>

            {errorMessage && (
              <p className={styles.errorMessage}>{errorMessage}</p>
            )}

            <p className={styles["otp-resend"]}>
              Didn’t get a code?{" "}
              <span onClick={handleResendOtp}>
                <u>Click to resend.</u>
              </span>
            </p>

            <div className={styles["otp-actions"]}>
              <button className={styles["cancel-btn"]} onClick={onCancel}>
                Cancel
              </button>
              <button
                className={styles["verify-btn"]}
                onClick={handleVerifyOtp}
              >
                Verify
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* ✅ Modal */}
      {otpConfirmationModal && (
        <div className={styles.modalOverlay}>
          <ToastContainer />
          <Confirmation
            open={otpConfirmationModal}
            onClose={handleMenuClose}
            onConfirm={() => {
              navigate("/aepoc-login"); // ✅ only navigate after clicking Continue in modal
              handleMenuClose();
            }}
          />
        </div>
      )}
    </div>
  );
};

export default AepocOtpCard;
