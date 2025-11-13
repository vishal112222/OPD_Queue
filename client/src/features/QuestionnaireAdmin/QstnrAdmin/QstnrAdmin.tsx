import React from "react";
import QstnrFilter from "./components/QstnrFilter";
import QstnrGridView from "./components/QstnrGridView";
import QstnrHeader from "./components/QstnrHeader";
import QstnrListView from "./components/QstnrListView";
import { useQstnrAdmin } from "./useQstnrAdmin";
import styles from "./components/QstnrActionModal.module.css";

const QstnrAdmin = () => {
  const { viewMode } = useQstnrAdmin();

  return (
    <div className={styles.mainContainer}>
      <QstnrHeader />

      <div className={styles.bodyContainer}>
        {/* Filters Row - now without SearchBar */}
        <div className={styles.filtersContainer}>
          <QstnrFilter />
        </div>

        <div className={styles.scrollableArea}>
          {viewMode === "list" ? <QstnrListView /> : <QstnrGridView />}
        </div>
      </div>
    </div>
  );
};

export default QstnrAdmin;
