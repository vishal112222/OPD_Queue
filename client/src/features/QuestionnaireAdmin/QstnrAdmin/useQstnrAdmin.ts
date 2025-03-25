import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store"; 
import { setFilter, resetFilters ,setViewMode} from "../../../redux/qstnrFilterSlice";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../api/useAxios";
import { getQstnrThunk } from "../../../redux/defineQstnrSlice";

export const useQstnrAdmin = () => {
  const axiosInstance = useAxios();
  const filtersState = useSelector((state: RootState) => state.filters);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [open, setOpen] = useState(false); 
  const { qstnrList} = useSelector((state: RootState) => state.defineQstnr);

  const handleNewQuestionnaire = () => {
    setOpen(true);
  };
  const handleClose = () => {
    setOpen(false);
  };
  const handleEdit = (id: string) => {
    navigate(`/landing/add-question?questionnaireId=${id}`);
  };
  const updateFilter = (key: keyof typeof filtersState, value: string) => {
    dispatch(setFilter({ key, value }));
  };
  const clearFilters = () => {
    dispatch(resetFilters());
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };
  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch(getQstnrThunk({ filters: filtersState, axiosInstance }));
        // const result = await getQuestionnaires(filtersState, axiosInstance);

      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, [filtersState, currentPage]);

  const handleViewChange = (
    event: React.MouseEvent<HTMLElement>,
    newViewMode: "list" | "grid" | null
  ) => {
  if (newViewMode) {
    console.log("newViewMode", event);
    dispatch(setViewMode(newViewMode));
  }
};

  return { 
    filters: filtersState, 
    updateFilter, 
    clearFilters, 
    handleNewQuestionnaire, 
    handleClose, 
    open, 
    searchTerm, 
    setSearchTerm ,
    handleViewChange,
    viewMode: filtersState.viewMode,
    handleEdit,
    handlePageChange,
    selectedRows,
    setSelectedRows,
    currentPage,
    qstnrList,
  };
};
