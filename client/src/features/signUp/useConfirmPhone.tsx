import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { RootState, AppDispatch } from '../../redux/store';
import {
  setOtp,
  setErrorMessage,
  setTimer,
  setIsResendDisabled,
  setOpenConfirmationModal,
  setActiveStep,
} from '../../redux/confirmPhoneSlice';
import useAxios from '../../api/useAxios';

const useConfirmPhone = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();

  const {
    otp,
    isOtpComplete,
    attempts,
    errorMessage,
    timer,
    isResendDisabled,
    openConfirmationModal,
    activeStep,
    // phoneNumber,
  } = useSelector((state: RootState) => state.confirmPhone);

  const [tenantIdVerify,setTenantIdVerify] = useState('');

useEffect(()=>{
  setTenantIdVerify(JSON.parse(localStorage.getItem('tenantId') || 'null'));

},[])

  useEffect(() => {
    dispatch(setIsResendDisabled(true));
    dispatch(setTimer(60));
  }, [dispatch]);

  useEffect(() => {
    dispatch(setOtp(otp));
  }, [otp, dispatch]);

  useEffect(() => {
    if (timer > 0 && isResendDisabled) {
      const interval = setInterval(() => {
        dispatch(setTimer(timer - 1));
      }, 1000);

      return () => clearInterval(interval);
    } else if (timer === 0) {
      dispatch(setIsResendDisabled(false));
    }
  }, [timer, isResendDisabled, dispatch]);

  useEffect(() => {
    if (attempts <= 0) {
      toast.error('Too many failed attempts. Redirecting to signup.');
      navigate('/');
    }
  }, [attempts, navigate]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (/[^0-9]/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    dispatch(setOtp(newOtp));

    if (value && index < 5) {
      document.getElementById(`otp-input-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`)?.focus();
    }
  };

  const verifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!otp || !isOtpComplete) {
      dispatch(setErrorMessage('Please enter the full OTP.'));
      return;
    }

    try {
      console.log('Verifying OTP...');
      const response = await axiosInstance.post('/api/auth/verify-otp', { phoneOtp: otp.join(''), tenantId: tenantIdVerify }, { withCredentials: true });

      if (response.data.message === 'OTP verified, Check email for Login credentials.') {
        dispatch(setActiveStep(2));
        toast.success("OTP verified successfully.");

        setTimeout(() => {
          dispatch(setActiveStep(3));
          dispatch(setOpenConfirmationModal(true)); // Show modal instead of redirecting
        }, 1500);
      } else {
        dispatch(setErrorMessage('Incorrect OTP.'));
      }
    } catch (error) {
      toast.error('OTP is invalid or has expired');
      console.error('Error verifying otp: ', error);
    }
  };

  const handleResendOtp = async () => {
    try {
      console.log('Resending OTP...');
      const response = await axiosInstance.post('/api/auth/resend-otp', { tenantId: tenantIdVerify, resendFor: 'Mobile'  }, { withCredentials: true });

      if (response.data.message === 'OTP resent succesfully') {
        toast.success('New OTP sent successfully!');

        dispatch(setOtp(Array(6).fill('')));
        dispatch(setIsResendDisabled(true));
        dispatch(setTimer(60));
      }
    } catch (error) {
      console.error('Error resending OTP:', error);
      toast.error('Failed to resend OTP. Please try again.');
    }
  };

  return {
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
  };
};

export default useConfirmPhone;
