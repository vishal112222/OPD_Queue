import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { setModalData, setSelectedRow } from "../../../../redux/assessmentSlice";
export  interface Comment {
    Date: string;
    Comment: string;
  }

  export   interface DeviceReference {
    DeviceName: string;
    AssessmentQuestion: string;
    ClientResponse: string;
    QuestionFinding: string;
    ResponseReason: string;
  }
  
  export  interface Comment {
    Date: string;
    Comment: string;
  }
  
  export interface AssessmentData {
    DeviceType: string;
    Questionnaire: string;
    AEInternalAssessor: string;
    DeviceReference: DeviceReference[];
    Comments: Comment[];
  }
  
  export interface TableRow {
    id: string;
    groupId: string;
    deviceType: string;
    questionnaire: string;
    stakeholder: string;
    deviceName: string;
    assessmentQuestion: string;
    clientResponse: string;
    questionFinding: string;
    responseReason: string;
    rowData: {
      rowIndex: number;
      refIndex: number;
      itemComments: Comment[];
    };
    isFirstInGroup: boolean;
    groupLength: number;
    _deviceType: string;
    _questionnaire: string;
    _stakeholder: string;
    _addComment: boolean;
  }
  
  export interface TableColumn<T> {
    key: keyof T | string;
    header: string;
    render?: (value: T[keyof T], row: T) => JSX.Element | null;
  }

const useAssessmentDrawer = () => {

  const { modalData, newComment,  selectedRow } = useSelector(
    (state: RootState) => state.assessment
    );
  const dispatch = useDispatch();
  const handleRowClick = (deviceName: string, rowIndex: string) => {
    dispatch(setSelectedRow({ row: rowIndex, deviceName }));
  };

  const openModal = (comments: Comment[], rowIndex: string) => {
    dispatch(setModalData({ id: rowIndex, content: "Comment Section", comments }));
  };


  const closeModal = () => {
    dispatch(setModalData(null));
  };

    
    return {
        closeModal,
        openModal,
        handleRowClick,
        modalData,
        newComment,
        selectedRow,
    }
}

export default useAssessmentDrawer;