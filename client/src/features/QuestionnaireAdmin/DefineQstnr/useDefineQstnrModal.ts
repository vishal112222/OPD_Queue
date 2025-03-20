import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../redux/store";
import { setFilter, resetFilters } from "../../../redux/qstnrCreateFilterSlice";
import type { FilterState } from "../../../redux/qstnrCreateFilterSlice";
import { setName, setDescription } from "../../../redux/defineQstnrSlice";
import { useNavigate } from "react-router-dom";
import { createQuestionnaire } from "../../../api/qstnr";
import { addQstnrId } from "../../../redux/qstnrSlice";
import useAxios from "../../../api/useAxios";
export const useDefineQstnrModal = () => {
  const axiosInstance = useAxios();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const modalState = useSelector((state: RootState) => state.defineQstnr);
  const createQstnrFilter = useSelector(
    (state: RootState) => state.QstnrCreateFilters
  );

  async function onCreate() {
    try {
      const payload = {
        complianceType: createQstnrFilter.complianceType,
        description: modalState.description,
        industrySize: createQstnrFilter.industrySize,
        industryType: createQstnrFilter.industryType,
        phase: createQstnrFilter.phase,
        questions: [],
        title: modalState.title,
      };
      const response = await createQuestionnaire(payload, axiosInstance);
      if (!response  ) {
        throw new Error("Invalid response: " + JSON.stringify(response));
      }
      const questionnaireId = response._id;
      console.log("Questionnaire created with ID:", questionnaireId);
      dispatch(addQstnrId(questionnaireId));
      dispatch(setName(""));
      dispatch(setDescription(""));
      dispatch(resetFilters());
  
      setTimeout(() => {
        navigate(`/landing/add-question?questionnaireId=${questionnaireId}`);
      }, 2000);
  
    } catch (error) {
      console.error("Error creating questionnaire:", error);
    }
  }
  

  return {
    ...modalState,
    filters: createQstnrFilter,
    setName: (name: string) => dispatch(setName(name)),
    setDescription: (desc: string) => dispatch(setDescription(desc)),
    updateFilter: (filterKey: keyof FilterState, value: string) =>
      dispatch(setFilter({ key: filterKey, value })),
    onCreate
  };
};
