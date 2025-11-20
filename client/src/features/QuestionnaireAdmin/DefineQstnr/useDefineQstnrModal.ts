import { useSelector, useDispatch } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { setFilter, resetFilters, FilterState, createQstnrThunk, updateQstnrThunk, setQstnrPhase, setSelectedQstnrName, setEditDirty, setEditHasSaved } from "../../../redux/defineQstnrSlice";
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
  
      const response = await dispatch(createQstnrThunk({ data: payload, axiosInstance })).unwrap();
  
      if (!response || !response.id) {
        throw new Error("Invalid response: " + JSON.stringify(response));
      }
  
      const questionnaireId = response.id;
      console.log("Questionnaire created with ID:", questionnaireId);
      
      navigate(`/landing/add-question?questionnaireId=${questionnaireId}`);
     
      setTimeout(() => {
        dispatch(setName(""));
        dispatch(setDescription(""));
        dispatch(resetFilters());
      }, 2000);

      setSnackbarMessage("Questionnaire created successfully!");
      setSnackbarOpen(true);
      dispatch(setEditDirty(false));
      dispatch(setEditHasSaved(true));
    } catch (error) {
      console.error("Error creating questionnaire:", error);
      setSnackbarMessage("Failed to create questionnaire.");
      setSnackbarOpen(true);
    }
  }

  async function onUpdate(
    questionnaireId: string,
    setSnackbarMessage: (msg: string) => void,
    setSnackbarOpen: (open: boolean) => void
  ) {
    if (!questionnaireId) {
      setSnackbarMessage("No questionnaire selected to update.");
      setSnackbarOpen(true);
      return;
    }
    try {
      const payload = {
        complianceType: createQstnrFilter.complianceType,
        description: modalState.description,
        industrySize: createQstnrFilter.industrySize,
        industryType: createQstnrFilter.industryType,
        phase: createQstnrFilter.phase,
        deviceType: createQstnrFilter.deviceType,
        title: modalState.title,
      };

      await dispatch(
        updateQstnrThunk({
          id: questionnaireId,
          data: payload,
          axiosInstance,
        })
      ).unwrap();

      dispatch(setQstnrPhase(createQstnrFilter.phase));
      dispatch(setSelectedQstnrName(modalState.title));
      dispatch(setEditDirty(false));
      dispatch(setEditHasSaved(true));

      setSnackbarMessage("Questionnaire updated successfully!");
      setSnackbarOpen(true);
    } catch (error) {
      console.error("Error updating questionnaire:", error);
      setSnackbarMessage("Failed to update questionnaire.");
      setSnackbarOpen(true);
    }
  }
  
  

  return {
    ...modalState,
    filters: createQstnrFilter,
    setName: (name: string) => {
      dispatch(setName(name));
      dispatch(setEditDirty(true));
      dispatch(setEditHasSaved(false));
    },
    setDescription: (desc: string) => {
      dispatch(setDescription(desc));
      dispatch(setEditDirty(true));
      dispatch(setEditHasSaved(false));
    },
    updateFilter: (filterKey: keyof FilterState, value: string) => {
      dispatch(setFilter({ key: filterKey, value }));
      dispatch(setEditDirty(true));
      dispatch(setEditHasSaved(false));
    },
    onCreate,
    onUpdate
  };
};
