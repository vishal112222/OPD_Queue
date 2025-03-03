import React from 'react'
import logo from '../../common/assets/LPlogo.png';
import Bookmark from "./components/Bookmark";
import Notification from "./components/Notification";
import ProfileSetting from "./components/ProfileSetting";
import styles from './styles/LPHeader.module.css';
import LogOut from './components/LogOut';

const LPHeader: React.FC = () => {
  return (
    <div className={styles.lpHeaderContainer}>
        <div className={styles.lpHeaderLogo}>
        <img src={logo} alt='logo' />
        </div>
        <div className={styles.lpHeaderIcons}>
          <Bookmark />
          <Notification />
          <ProfileSetting />
          <LogOut open={false} onClose={function (): void {
          throw new Error('Function not implemented.');
        } } onLogout={function (): void {
          throw new Error('Function not implemented.');
        } } />
        </div>
    </div>
  )
}

export default LPHeader