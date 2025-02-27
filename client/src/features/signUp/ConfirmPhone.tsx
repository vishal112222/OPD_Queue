import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import { useNavigate } from 'react-router-dom';
import styles from './ConfirmPhone.module.css';
import {
  setOtp,
  setAttempts,
  setErrorMessage,
  setTimer,
  setIsResendDisabled,
  setOpenConfirmationModal,
  setActiveStep,
} from '../../redux/confirmPhoneSlice';
import logo from '../../common/assets/logo.png';
import useConfirmPhone from './useConfirmPhone';
import { Typography } from '@mui/material';
import { ToastContainer } from 'react-toastify';
import ProgressBar from '../../common/component/ProgressBar';
import Confirmation from './Confirmation';

const ConfirmPhone = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const {
    otp,
    isOtpComplete,
    attempts,
    errorMessage,
    timer,
    isResendDisabled,
    openConfirmationModal,
    activeStep,
    handleChange,
    handleKeyDown,
    verifyOtp,
    handleResendOtp,
  } = useConfirmPhone();

  // useEffect(() => {
  //   dispatch(setIsResendDisabled(true));
  //   dispatch(setTimer(60));
  // }, [dispatch]);

  // useEffect(() => {
  //   dispatch(setOtp(otp));
  // }, [otp, dispatch]);

  // useEffect(() => {
  //   if (timer > 0 && isResendDisabled) {
  //     const interval = setInterval(() => {
  //       dispatch(setTimer(timer - 1));
  //     }, 1000);

  //     return () => clearInterval(interval);
  //   } else if (timer === 0) {
  //     dispatch(setIsResendDisabled(false));
  //   }
  // }, [timer, isResendDisabled, dispatch]);

  // useEffect(() => {
  //   if (attempts <= 0) {
  //     alert('Too many failed attempts. Redirecting to signup.');
  //     sessionStorage.removeItem('userSignupData');
  //     navigate('/');
  //   }
  // }, [attempts, navigate]);

  return (
    <div className={styles["b_confirm-phone-container"]}>
      {/* Progress Header */}
      <div className={styles["b_header-container"]}>
        <div className={styles["b_progress-header"]}>
          <div className={styles["b_logo"]}>
            <img src={logo} alt="Panacea Infosec" />
            <Typography>
              <span className={styles["b_logo-text"]}>
                Panacea <strong className={styles["b_infosec"]}>INFOSEC</strong>
              </span>
            </Typography>
          </div>
          <div className={styles["progressbar"]}>
            <ProgressBar activeStep={activeStep} />
          </div>
        </div>
      </div>

      <main className={styles["b_main-content"]}>
        <div className={styles["b_verification-card"]}>
          <div className={styles["verification-card-content"]}>
            <button className={styles["b_back-button"]} onClick={() => navigate('/')}>← Back</button>
            <h2>Confirm your phone number</h2>
            <p>Enter the 6-digit code we just sent to +91 **********</p>

            <div className={styles["b_otp-inputs"]}>
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-input-${index}`}
                  type="text"
                  maxLength={1}   // Should be number instead of string
                  className={styles["b_otp-input"]}
                  value={digit}
                  onChange={(e) => handleChange(e, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                />
              ))}
            </div>
            <div className={styles["b_verification-card-footer"]}>
              <div className={styles["b_resend-container"]}>
                <button className={styles["b_verify-button"]} onClick={verifyOtp} disabled={!isOtpComplete}>Verify now</button>
                {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
              </div>

              <div className={styles["b_resend-subcontainer"]}>
                <p className={styles["b_resend-info"]}>
                  Wait {timer} sec before requesting a new code.
                </p>
                <button className={styles["b_resend-button"]} onClick={handleResendOtp} disabled={isResendDisabled}>
                  Resend New Code
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Modal Popup for Confirmation Page */}
      {openConfirmationModal && (
        <div className={styles["b_modal-overlay"]}>
          <Confirmation onClose={() => dispatch(setOpenConfirmationModal(false))} />
        </div>
      )}

      <ToastContainer />
    </div>
  );
};

export default ConfirmPhone;
