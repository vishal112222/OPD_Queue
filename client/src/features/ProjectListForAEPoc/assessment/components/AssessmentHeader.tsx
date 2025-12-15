import styles from "../styles/AssessmentHeader.module.css";
import SortDropdown from "../../../../common/component/SortDropdown";
import { setSort } from "../../../../redux/projectManagementSlice";
import SearchBar from "../../../../common/ui/SearchBar";
import useAEPocAssessmentView from "../useAEPocAssessmentView";

const AssessmentHeader = () => {
  const { dispatch, searchValue, handleSearchChange } =
    useAEPocAssessmentView();

  return (
    <div className={styles.headerContainer}>
      {" "}
      <SearchBar
        placeholder="Search Assigned AE IA"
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
};

export default AssessmentHeader;
