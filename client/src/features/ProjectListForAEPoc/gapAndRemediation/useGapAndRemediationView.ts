import React, { useCallback, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import useAxios from '../../../api/useAxios';
import { RootState } from '../../../redux/store';
import { createDebounce } from '../../../common/hooks/useDebouncedValue';
import { setSearchFilter } from '../../../redux/projectManagementSlice';
import { getgapsForAEPoc } from '../../../api/project';
export interface AEPocAssessorGapCard {
  AEInternalAssessor: string;
  AEInternalAssessorName: string;
  totalGapsIdentified: number;
  lastGapIdentifiedOn: string; // ISO date string
  status: "Completed" | "In Progress";
}
export interface AEPocAssessorGapResponse {
  data: AEPocAssessorGapCard[];
  totalCount: number;
  page: number;
  limit: number;
}


const useGapAndRemediationView = () => {
   const dispatch = useDispatch();
   const axiosInstance = useAxios();
  const [assessors, setAssessors] = useState<AEPocAssessorGapCard[]>([]);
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
    const response: AEPocAssessorGapResponse = await getgapsForAEPoc(
      axiosInstance,
       "691c465b4b34d01dcc0ad3de",
      sort,
      search,
      currentPage,
      pageSize
    );
console.log("AEPoc Data:", response);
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
    search,
selectedProject,
  };
}

export default useGapAndRemediationView