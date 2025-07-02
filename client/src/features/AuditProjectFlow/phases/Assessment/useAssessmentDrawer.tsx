import { useDispatch } from "react-redux";
import { RocControlFindingDTO, submitControlAssessment } from "../../../../api/rocData";
import useAxios from "../../../../api/useAxios";
import { AppDispatch } from "../../../../redux/store";
import { setSelectedControlFinding } from "../../../../redux/assessmentSlice";
import { useState } from "react";

const useAssessmentDrawer = () => {
    const axiosInstance = useAxios();
    const dispatch = useDispatch<AppDispatch>();
    const [expanded, setExpanded] = useState<string | false>("panel1");
    const submitControlFinding = async (data: RocControlFindingDTO) => {
        try {
        
        const response = await submitControlAssessment(
            axiosInstance,
            data
        );
        const res = response.data;
        if (res) {
            dispatch(setSelectedControlFinding(res))
        }
        } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
        }
    };

    const handleChange = (panel: string) => (_event: React.SyntheticEvent, newExpanded: boolean) => {
    
        setExpanded(newExpanded ? panel : false);
      };
    return {
        submitControlFinding,
        handleChange,
        expanded
    }
}

export default useAssessmentDrawer;