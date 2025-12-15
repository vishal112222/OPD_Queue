import { useCallback, useState } from "react";
import useAxios from "../../../api/useAxios";
import { useDispatch, useSelector } from "react-redux";
import { getAssignedTasks } from "../../../api/project";
import { RootState } from "../../../redux/store";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { setSearchFilter } from "../../../redux/projectManagementSlice";
interface AssessmentAssessorCardData {
  assessorName: string;
  totalAssignments: number;
  lastAssignedDate: string;
  status: "Not Started" | "In Progress" | "Completed";
}
const useAEPocAssessmentView = () => {
    const dispatch = useDispatch();
   const axiosInstance = useAxios();
  const [assessors, setAssessors] = useState<AssessmentAssessorCardData[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const pageSize = 5;
const sort =useSelector((state:RootState)=>state.projectManagement.sort);
const selectedProject = useSelector((state:RootState)=>state.projectView.selectedProject);
const search = useSelector((state: RootState) => state.projectManagement.search);
const [searchValue, setSearchValue] = useState("");
  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 700),
    [dispatch,search]
  );
  
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };
   const fetchAEPocData = async () => {
    const response = await getAssignedTasks(
      axiosInstance,
      selectedProject?._id || "",
      sort,
      search,
      currentPage,
      pageSize
    );

    setAssessors(response.data);
    setTotalCount(response.totalCount);
  };
   return {
    assessors,
    fetchAEPocData,
    sort,
    currentPage,
    totalCount,
    pageSize,
    setCurrentPage,
    dispatch,
    searchValue,
    handleSearchChange,
    search

  };
}

export default useAEPocAssessmentView