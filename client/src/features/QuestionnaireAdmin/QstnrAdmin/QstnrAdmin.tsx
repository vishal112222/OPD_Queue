import QstnrFilter from "./components/QstnrFilter";
import QstnrGridView from "./components/QstnrGridView";
import QstnrHeader from "./components/QstnrHeader";
import QstnrListView from "./components/QstnrListView";
import { useQstnrAdmin } from "./useQstnrAdmin";
import styles from "./components/QstnrActionModal.module.css";

const QstnrAdmin: React.FC = () => {
  const {
    viewMode,
  } = useQstnrAdmin();

  return (
    <div className={styles.mainContainer}>
      <QstnrHeader />

      <div className={styles.bodyContainer}>
        <div className={styles.filtersContainer}>        
        </div>
        <QstnrFilter />

       <div>
                {viewMode === "list" ? (
                  <QstnrListView />
                ) : (
                  <QstnrGridView />
                )}
              </div>
      </div>
    </div>
  );
};


export default QstnrAdmin;
