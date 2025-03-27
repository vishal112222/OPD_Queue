import { useState } from 'react'
import { openLogoutModal, closeLogoutModal } from '../../../redux/LogoutSlice';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import useAxios from '../../../api/useAxios';

const useProfileSetting = () => {
      const dispatch = useDispatch();
      const navigate = useNavigate();
      const axiosInstance = useAxios();

    const [dropdownVisible, setDropdownVisible] = useState(false);

    const toggleDropdown = () => {
        setDropdownVisible(prevState => !prevState);
      };
    
      const handleMenuOpen = () => {
        dispatch(openLogoutModal());
        setDropdownVisible(true);
      };
    
      const handleMenuClose = () => {
        dispatch(closeLogoutModal());
        setDropdownVisible(true);
      };
    
      const handleLogout = async() => {
        console.log('Logging out...');
        try{
            const response = await axiosInstance.post('/api/auth/logout');
            console.log('Logout successful', response.data);

            if (response.data.message === 'Logged out successfully') {
              localStorage.removeItem('persist:root');
                console.log(response.data.message);
                navigate('/');
        }
        } catch (error) {
            console.error('Logout failed', error);
        } finally {
            handleMenuClose(); // Close the modal regardless of success/failure
        }
    
        handleMenuClose();
      };

  return {
    dropdownVisible,
    setDropdownVisible,
    toggleDropdown,
    handleMenuOpen,
    handleMenuClose,
    handleLogout,
  }
}

export default useProfileSetting;
