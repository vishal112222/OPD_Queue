import styles from "./LoginSignupLeftPage.module.css";
import Logo from "../../common/assets/PI Logo 1.jpg";

const LoginSignupLeftPage = () => {
  return (
    <div className={styles.leftContainer}>
      <div className={styles.logoContainer}>
        <img className={styles.logo} src={Logo} alt="Panacea Infosec" />
      </div>

      <h1 className={styles.heading}>
        Your trusted partner in
        <br />
        payment security audits.
      </h1>
      <p className={styles.subheading}>
        Panacea Infosec brings clarity to payment security. Helping
        <br />
        enterprises stay compliant, secure, and audit-ready.
      </p>
    </div>
  );
};

export default LoginSignupLeftPage;
