import QstnrFilter from "./components/QstnrFilter";
import QstnrGridView from "./components/QstnrGridView";
import QstnrHeader from "./components/QstnrHeader";
import QstnrListView from "./components/QstnrListView";
import { useQstnrAdmin } from "./useQstnrAdmin";
import { useSearchFilter } from "../../../common/hooks/useSearchFilter";
import styles from "./components/QstnrActionModal.module.css"
import SearchBar from "../../../common/ui/SearchBar";
const QstnrAdmin = () => {
  
  const { viewMode } = useQstnrAdmin();
   const { localSearchValue, handleSearchChange } = useSearchFilter();
  
  return (
    <div className={styles.mainContainer}>
      <QstnrHeader />

      <div className={styles.bodyContainer}>
        <div className={styles.searchAndFiltersRow}>
          <SearchBar
            value={localSearchValue}
            onChange={handleSearchChange}
            className={styles.searchBar}
          />
          <QstnrFilter />
        </div>

        <div className={styles.scrollableArea}>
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
