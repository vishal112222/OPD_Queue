import React from 'react';
import styles from '../styles/PLHeader.module.css';
import WindowIcon from '@mui/icons-material/Window';
import {AlignJustify}  from 'lucide-react';
import { usePLFilters } from '../hooks/usePLFilters';
const ToggleView: React.FC = () => {
const { handleViewChange,currentView} = usePLFilters();

  return (
    <div className={styles.toggleContainer}>
      <button
        onClick={() => handleViewChange('list')}
        className={`${styles.toggleButton} ${styles.leftButton} ${
          currentView === 'list' ? styles.active : ''
        }`}
        aria-label="List view"
      >
          <AlignJustify  className={styles.icon} />
      </button>
      <button
        onClick={() => handleViewChange('grid')}
        className={`${styles.toggleButton} ${styles.rightButton} ${
          currentView === 'grid' ? styles.active : ''
        }`}
        aria-label="Grid view"
      >
        <WindowIcon className={styles.icon} />
      </button>
    </div>
  );
};

export default ToggleView;