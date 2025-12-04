import React from 'react';
import PLHeader from './PLHeader';
import PLFilters from './PLFilters';
import PLListView from './PLListView';
import PLGridView from './PLGridView';
import ToggleView from './components/ToggleView';
import style from './styles/PLHeader.module.css';
import { usePLFilters } from './hooks/usePLFilters';

const PLQSA: React.FC = () => {
  const {currentView} = usePLFilters();
  return (
    <>
      <PLHeader />
      <div className={style.filterRow}>
        <PLFilters />
        <ToggleView />
      </div>
      {currentView === 'list' ? <PLListView /> : <PLGridView />}
    </>
  );
};

export default PLQSA;