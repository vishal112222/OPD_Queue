import React from "react";
import styles from "./styles/ClientManagement.module.css";
import ClientManagementHeader from "./components/ClientManagementHeader";
import ClientFilter from "./components/ClientFilter";
import ClientManagementGridView from "./components/ClientManagementGridView";
import ClientManagementListView from "./components/ClientManagementListView";
import SearchBar from "../../common/ui/SearchBar";
import { useSearchFilter } from "../../common/hooks/useSearchFilter";
import useClientManagement from "./useClientManagement";

const ClientManagement: React.FC = () => {
  const { viewMode } = useClientManagement();
  const { localSearchValue, handleSearchChange } = useSearchFilter();

  return (
    <div className={styles.mainContainer}>
      <ClientManagementHeader />

      <div className={styles.bodyContainer}>
        <div className={styles.searchAndFiltersRow}>
          <SearchBar
            value={localSearchValue}
            onChange={handleSearchChange}
            className={styles.searchBar}
          />
          <ClientFilter />
        </div>

        <div className={styles.scrollableArea}>
          {viewMode === "list" ? (
            <ClientManagementListView />
          ) : (
            <ClientManagementGridView />
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientManagement;
