import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../../../../redux/scopingSlice";
import styles from "./ScopingView.module.css";
import Questionnaire from "./components/Questionnaire";
import ScopeGraph from "./components/ScopeGraph";
import CDEDocuments from "./components/CDEDocuments";
import { RootState } from "../../../../redux/store";
import ScopeDocuments from "./components/ScopeDocuments";
import { useEffect } from "react";

const ScopingView = () => {
  const dispatch = useDispatch();
  const activeTab = useSelector((state: RootState) => state.scoping.activeTab);

  const handleTabClick = (tabName: string) => {
    dispatch(setActiveTab(tabName));
  };

  useEffect(() => {
    // Set default tab on component mount
    dispatch(setActiveTab("Questionnaire"));
  }, []);

  return (
    <div>
      <div className={styles.ScopingtabContainer}>
        {[
          "Questionnaire",
          "Scope Graph",
          "CDE Documents",
          "Scope Documents",
          "In-Scope/ Out-Scope Assets"
        ].map((tab) => (
          <button
            key={tab}
            className={`${styles.tab} ${
              activeTab === tab ? styles.activeTab : ""
            }`}
            onClick={() => handleTabClick(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.tabContent}>
        {activeTab === "Questionnaire" && <Questionnaire />}
        {activeTab === "Scope Graph" && <ScopeGraph />}
        {activeTab === "CDE Documents" && <CDEDocuments />}
        {activeTab === "Scope Documents" && <ScopeDocuments />}
      </div>
    </div>
  );
};

export default ScopingView;
