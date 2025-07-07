import { useDispatch, useSelector } from "react-redux";
import { selectExpandablePanelState, selectSelectedControl, setSelectedControlQuestions, setSelectedExpandableButton, toggleExpandablePanel } from "../../../../redux/assessmentSlice";
import { fetchControlQuestions } from "../../../../api/rocData";
import useAxios from "../../../../api/useAxios";
import { RootState } from "../../../../redux/store";
import { useEffect } from "react";


export interface AssessmentQuestion {
  projectId: string;
  controlNo: string;
  deviceRef: string;
  qstnID: string;
  qstnDesc: string;
  response: string;
  evidences: string[];
}

const useExpandPanel = () => {

    const dispatch = useDispatch();
    const axiosInstance = useAxios();
    const { height, isExpanded, selectedButton } = useSelector(
      selectExpandablePanelState
    );

    const selectedControl = useSelector(selectSelectedControl);
    const selectedProject = useSelector(  
        (state: RootState) => state.projectView.selectedProject
        );
    const toggleHeight = () => {
      dispatch(toggleExpandablePanel());
    };
  
    const handleButtonSelect = async (buttonName: string) => {
      await fetchControlFindingQuestions()
      dispatch(setSelectedExpandableButton(buttonName));
    };

    const fetchControlFindingQuestions = async () => {
      if(selectedProject?._id && selectedControl?.title){
        try {
          const response = await fetchControlQuestions(
              axiosInstance,
              selectedControl?.title || "",
              selectedProject?._id || "",
          );
          
          const res = response.data;
          if (res) {
              dispatch(setSelectedControlQuestions(res))
          }
          } catch (err) {
          console.error( err);
          }
      }
        
    };

    useEffect(()=>{
      dispatch(setSelectedControlQuestions([]))
      handleButtonSelect("")
    },[selectedControl])

    
    return {
        height,
        isExpanded,
        selectedButton,
        toggleHeight,
        handleButtonSelect
    }
}

export default useExpandPanel;