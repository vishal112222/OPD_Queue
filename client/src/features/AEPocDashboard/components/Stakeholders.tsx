import { Mail } from 'lucide-react';
import styles from './stakeholders.module.css';
import useDashboard from '../useDashboard';
 
 
type Stakeholder = {
  name: string;
  email?: string;
  role: string;
};
 
const Stakeholders = () => {
  const { project } = useDashboard();
 
  const stakeholders = project?.assignedTo || [];
 
  return (
    <div className={styles.stakeholdercontainer}>
      <div className={styles.header}>
        <h3 className={styles.title}>Stakeholders</h3>
      </div>
 
      <div className={styles.grid}>
        {stakeholders.map((stakeholder: Stakeholder, idx: number) => {
          const initials = stakeholder.name
            .split(' ')
            .map((word: string) => word[0])
            .join('')
            .toUpperCase();
 
 
          return (
            <div key={idx} className={styles.stakeholderCard}>
              <div className={styles.avatar}><span className={styles.initials}>{initials}</span></div>
 
              <div className={styles.stakeholderInfo}>
                <h4 className={styles.name}>{stakeholder.name}</h4>
 
                <span
                  className={styles.roleBadge}
                >
                  {stakeholder.role}
                </span>
 
                  <div className={styles.email}>
                    <Mail className={styles.emailIcon} />
                    {stakeholder.email || "example@gmail.com"}
                  </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
 
export default Stakeholders;
 