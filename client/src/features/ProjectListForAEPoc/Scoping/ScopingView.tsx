import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../../../redux/scopingSlice";
import styles from "./ScopingView.module.css";
import Questionnaire from "./components/Questionnaire";
import CDEDocuments from "./components/CDEDocuments";
import { RootState } from "../../../redux/store";
import ScopeDocuments from "./components/ScopeDocuments";
import { ChevronsUpDown } from "lucide-react";
import { useState } from "react";
import SortMenu from "../../../common/ui/SortMenu";
import { useScopeDocument } from "./hooks/useScopeDocuments";

const ScopingView = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state: RootState) => state.scoping.activeTab);

  const handleTabClick = (tabName: string) => {
    dispatch(setActiveTab(tabName));
  };

  const { scopingDataArray} = useScopeDocument();

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [sortOption, setSortOption] = useState<string>("");
  const isSortOpen = Boolean(anchorEl);

  const handleSortClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSortSelect = async (value: string) => {
    setSortOption(value);
    setAnchorEl(null);
  };

  return (
    <div>
      <div className={styles.ScopingtabContainer}>
        {["Questionnaire", "CDE Documents", "Scope Documents"].map((tab) => (
          <button
            key={tab}
            className={`${styles.tab} ${
              activeTab === tab ? styles.activeTab : ""
            }`}
            onClick={() => handleTabClick(tab)}
          >
            {tab}

            {tab === "Questionnaire" && (
              <div  onClick={handleSortClick} className={styles.iconUpDown}>
              <ChevronsUpDown
                size={18}
              />
              </div>
            )}
          </button>
        ))}
      </div>

      <SortMenu
        anchorEl={anchorEl}
        open={isSortOpen}
        onClose={() => setAnchorEl(null)}
        sortOption={sortOption}
        onSelect={handleSortSelect}
      />

      <div className={styles.tabContent}>
        {activeTab === "Questionnaire" && (
          <Questionnaire scopingDataArray={scopingDataArray} sortOption={sortOption} />
        )}
        {activeTab === "CDE Documents" && <CDEDocuments />}
        {activeTab === "Scope Documents" && <ScopeDocuments />}
      </div>
    </div>
  );
};

export default ScopingView;
