import Confirmation from "./Confirmation";
import styles from "../styles/OtpCard.module.css";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";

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

const OtpCard = ({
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
  const otpLength = otp.length;

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;
    e.preventDefault();

    const digits = pasted.slice(0, otpLength).split("");
    digits.forEach((d, i) => handleChange(d, i));
    inputRefs.current[Math.min(digits.length, otpLength) - 1]?.focus();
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
                  id={`otp-input-${index}`}
                  ref={(el) => el && (inputRefs.current[index] = el)}
                  value={digit}
                  maxLength={1}
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  aria-label={`OTP digit ${index + 1}`}
                  className={`${styles["otp-input"]} ${
                    errorMessage && index === otp.length - 1
                      ? styles["error"]
                      : ""
                  }`}
                  onChange={(e) => {
                    const next = e.target.value.replace(/\D/g, "").slice(-1);
                    handleChange(next, index);
                    if (
                      next !== "" &&
                      index < inputRefs.current.length - 1
                    ) {
                      inputRefs.current[index + 1]?.focus();
                    }
                  }}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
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
          <Confirmation
            open={otpConfirmationModal}
            onClose={handleMenuClose}
            onConfirm={() => {
              navigate("/"); // ✅ only navigate after clicking Continue in modal
              handleMenuClose();
            }}
          />
        </div>
      )}
    </div>
  );
};

export default OtpCard;
