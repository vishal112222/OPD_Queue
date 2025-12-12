import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import PrimaryButton from "../ui/PrimaryButton";
import styles from './ThankYouPage.module.css';
import { useNavigate } from 'react-router-dom';
import useAssessor from '../../features/ProjectLIstForAssessor/useAssessor';

const ThankYouPage = () => {
  const {selectedProject} = useAssessor();
  const navigate = useNavigate();

  return (
    <div className={styles.container}>
      <CheckCircleIcon className={styles.icon} />
      <h2 className={styles.title}>Thank You!</h2>
      <p className={styles.message}>
        Thank you for completing the assessment and submitting the required details.
        Your contribution is vital in identifying and addressing compliance gaps.
        We appreciate your effort!
      </p>
      <PrimaryButton className={styles.button} onClick={() => selectedProject?.currentAuditStage === "assessment"  ? navigate('/landing/project-assessor'): navigate('/landing/project-aepoc')}>
        Go to Dashboard
      </PrimaryButton>
    </div>
  );
};

export default ThankYouPage;
