import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../../../redux/store";
import { setActiveTab } from "../../../../../redux/scopeDocumentSlice";
 

const headingToIdMap: Record<string, string> = {
    "Objective": "objective",
    "Business Overview": "businessOverview",
    "CDE": "cde",
    "Connected Systems": "connectedSystems",
    "Third-Party Services": "thirdPartyServices",
    "Out-of-Scope Systems": "outOfScope",
    "Data Flows": "dataFlow",
    "Risk Assessment": "riskAssessment"
};


export const useScopeDocument = () => {
    
    const dispatch = useDispatch();
    const headings = Object.keys(headingToIdMap);
  const activeTab = useSelector((state: RootState) => state.scopeDocument.activeTab);
   const handleTabClick = (heading: string) => {
      dispatch(setActiveTab(heading));
      const targetId = headingToIdMap[heading];
      if (targetId) {
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

  return {
    activeTab,
    handleTabClick ,
    headings,
  };
};
