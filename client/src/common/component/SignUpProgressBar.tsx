import styles from "./SignUpProgressBar.module.css";

interface ProgressProps {
  activeStep: number; // 1 = Phone , 2 = Email ...
}

const SignUpProgressBar = ({ activeStep }: ProgressProps) => {
  return (
    <section className={styles.progressbar}>
      {/* Step 1 */}
      <div className={styles.progressbarPhone}>
        <div
          className={
            activeStep > 1 ? styles.completedCircle : styles.activeCircle
          }
        >
          {activeStep > 1 ? "✔" : 1}
        </div>
        <div>Phone</div>
      </div>

      <div className={styles.divider}></div>

      {/* Step 2 */}
      <div className={styles.progressbarEmail}>
        <div
          className={
            activeStep === 2 ? styles.activeCircle : styles.pendingCircle
          }
        >
          2
        </div>
        <div>Email</div>
      </div>
    </section>
  );
};

export default SignUpProgressBar;
