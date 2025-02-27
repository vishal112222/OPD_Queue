import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setErrorMessage } from '../../redux/confirmPhoneSlice';

export const useConfirmation = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const sendEmailAndNavigate = async () => {
    // try {
    //   // Send the email request
    //   const response = await axios.post('http://localhost:8081/auth/mailer');
    //   console.log('Email sent successfully', response.data);

      // After sending the email, navigate to the SignIn page
      navigate('/Login');
    // } catch (error) {
    //   console.error('Error sending email:', error);
      // navigate('/Login');

      // Dispatch error message to store
      // if (axios.isAxiosError(error)) {
      //   if (error.response) {
      //     // Server responded with a status other than 2xx
      //     dispatch(setErrorMessage(`Error: ${error.response.data.message || 'Please try again later.'}`));
      //   } else if (error.request) {
      //     // No response from server
      //     dispatch(setErrorMessage('No response from server. Please check your internet connection.'));
      //   } else {
      //     // Other error
      //     dispatch(setErrorMessage(`Error: ${error.message || 'Unknown error.'}`));
      //   }
      // } else {
      //   // Non-Axios error
      //   dispatch(setErrorMessage(`Error: ${error instanceof Error ? error.message : 'Unknown error.'}`));
      // }
    // }
  };

  const navigation = async (e) => {
    e.preventDefault();
    navigate('/Login');
    // try {

    //     const response = await axios.post('http://localhost:8081/auth/mailer')
    //     console.log('Email sent successfully', response.data);
    // } catch (e) {
    //     console.log(e);
    //     alert('Error sending email. Please try again later.')
    // }

}

  return {
    sendEmailAndNavigate,
    navigation,
  };
};

export default useConfirmation;