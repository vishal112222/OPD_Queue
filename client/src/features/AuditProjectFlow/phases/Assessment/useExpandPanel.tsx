import { useDispatch, useSelector } from "react-redux";
import { selectExpandablePanelState, selectSelectedControl, setSelectedExpandableButton, toggleExpandablePanel } from "../../../../redux/assessmentSlice";
import { fetchControlQuestions } from "../../../../api/rocData";
import useAxios from "../../../../api/useAxios";
import { RootState } from "../../../../redux/store";
import { useEffect, useState } from "react";


interface AssessmentQuestion {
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
    const [assessmentQuestions,setAssessmentQuestions] = useState<AssessmentQuestion[]>([]);
    const selectedControl = useSelector(selectSelectedControl);
    const selectedProject = useSelector(  
        (state: RootState) => state.projectView.selectedProject
        );
    const toggleHeight = () => {
      dispatch(toggleExpandablePanel());
    };
  
    const handleButtonSelect = (buttonName: string) => {
      fetchControlFindingQuestions()
      dispatch(setSelectedExpandableButton(buttonName));
    };

    const fetchControlFindingQuestions = async () => {
        try {
        const response = await fetchControlQuestions(
            axiosInstance,
            selectedControl?.title || "",
            selectedProject?._id || "",
        );
        const res = response.data;
        if (res) {
            setAssessmentQuestions(res)
        }
        } catch (err) {
        console.error( err);
        }
    };

    useEffect(()=>{
        setAssessmentQuestions([])
    },[selectedControl])

    
    return {
        height,
        isExpanded,
        selectedButton,
        toggleHeight,
        handleButtonSelect,
        assessmentQuestions
    }
}

export default useExpandPanel;