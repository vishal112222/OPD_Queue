import React from 'react'
import useGapAndRemediationView from '../useGapAndRemediationView';
import styles from '../styles/GapAndRemediationHeader.module.css';
import SortDropdown from '../../../../common/component/SortDropdown';
import { setSort } from '../../../../redux/projectManagementSlice';
import SearchBar from '../../../../common/ui/SearchBar';
const GapAndRemediationHeader = () => {
  const { dispatch, searchValue, handleSearchChange } =
    useGapAndRemediationView();

  return (
    <div className={styles.headerContainer}>
      {" "}
      <SearchBar
        placeholder="Search Gaps AE IA"
        value={searchValue}
        onChange={handleSearchChange}
        className={styles.searchBar}
      />
      <SortDropdown
        mode="nameOnly"
        onChange={(v) => {
          if (v === "name_asc") dispatch(setSort({ assessorName: "asc" }));
          else if (v === "name_desc")
            dispatch(setSort({ assessorName: "desc" }));
        }}
      />
    </div>
  );
}

export default GapAndRemediationHeader