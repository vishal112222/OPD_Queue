import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { setFilter, resetFilters, FilterState, createQstnrThunk } from "../../../redux/defineQstnrSlice";
import { setName, setDescription } from "../../../redux/defineQstnrSlice";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../api/useAxios";
export const useDefineQstnrModal = () => {
  const axiosInstance = useAxios();
  const navigate = useNavigate();
   const dispatch = useDispatch<AppDispatch>();
  const modalState = useSelector((state: RootState) => state.defineQstnr);
  const createQstnrFilter = useSelector(
    (state: RootState) => state.defineQstnr.filters
  );
  async function onCreate(setSnackbarMessage: (msg: string) => void, setSnackbarOpen: (open: boolean) => void) {
    try {
      const payload = {
        complianceType: createQstnrFilter.complianceType,
        description: modalState.description,
        industrySize: createQstnrFilter.industrySize,
        industryType: createQstnrFilter.industryType,
        phase: createQstnrFilter.phase,
        deviceType:createQstnrFilter.deviceType,
        questions: [],
        title: modalState.title,
      };
  
      // Await the thunk dispatch
      const response = await dispatch(createQstnrThunk({ data: payload, axiosInstance })).unwrap();
  
      if (!response || !response._id) {
        throw new Error("Invalid response: " + JSON.stringify(response));
      }
  
      const questionnaireId = response._id;
      console.log("Questionnaire created with ID:", questionnaireId);
  
      dispatch(setName(""));
      dispatch(setDescription(""));
      dispatch(resetFilters());

      setSnackbarMessage("Questionnaire created successfully!");
      setSnackbarOpen(true);
  
      setTimeout(() => {
        navigate(`/landing/add-question?questionnaireId=${questionnaireId}`);
      }, 2000);
    } catch (error) {
      console.error("Error creating questionnaire:", error);
      setSnackbarMessage("Failed to create questionnaire.");
      setSnackbarOpen(true);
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
