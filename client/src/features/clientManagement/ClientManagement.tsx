import React from "react";
import styles from "./styles/ClientManagement.module.css";
import ClientManagementHeader from "./components/ClientManagementHeader";
import ClientFilter from "./components/ClientFilter";
import ClientManagementGridView from "./components/ClientManagementGridView";
import ClientManagementListView from "./components/ClientManagementListView";
import useClientManagement from "./useClientManagement";
import SearchBar from "../../common/ui/SearchBar";

import { useDispatch, useSelector } from "react-redux";

import { RootState } from "../../redux/store"
import { setSearchFilter } from "../../redux/clientManagementSlice";
// import EditClient from "./EditClient";
import { useState, useCallback } from "react";
import { createDebounce } from "../../common/hooks/useDebouncedValue"

const ClientManagement: React.FC = () => {

  const { viewMode } = useClientManagement();
   const dispatch = useDispatch();
  const search = useSelector(
    (state: RootState) => state.clientManagement.search
  );
  const [localSearchValue, setLocalSearchValue] = useState(search);

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 1000),
    [dispatch]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };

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
          <div className={styles.gridContainer}></div>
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
