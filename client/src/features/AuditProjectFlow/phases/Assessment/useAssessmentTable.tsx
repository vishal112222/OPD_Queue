import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { setModalData, setSelectedRow } from "../../../../redux/assessmentSlice";


interface Comment {
    Date: string;
    Comment: string;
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
        selectedRow
    }
}

export default useAssessmentDrawer;