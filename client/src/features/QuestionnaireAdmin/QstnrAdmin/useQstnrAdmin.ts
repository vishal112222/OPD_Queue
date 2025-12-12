import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import {
  setFilter,
  resetFilters,
  setViewMode,
  setSearchFilter,
} from "../../../redux/qstnrFilterSlice";
import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAxios from "../../../api/useAxios";
import {
  clearQstnr,
  deleteQstnrThunk,
  duplicateQstnrThunk,
  getQstnrThunk,
  setCurrentPage,
} from "../../../redux/defineQstnrSlice";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";

export const useQstnrAdmin = () => {
  const axiosInstance = useAxios();
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const qstnrFilters = useSelector((state: RootState) => state.qstnrFilters);
  const [sortBy, setSortBy] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  // const {sortBy: currentSortBy, sortOrder: currentSortOrder} = useSelector((state: RootState) => state.qstnrFilters.sorting);
  console.log("Sorting by:", sortBy);
  const handleSort = (key: string) => {
    setSortBy(key);
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  const viewMode = qstnrFilters.viewMode;

  const { qstnrList, currentPage, totalPages, totalCount } = useSelector(
    (state: RootState) => state.defineQstnr
  );

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [open, setOpen] = useState(false);

  const search = useSelector(
     (state: RootState) => state.qstnrFilters.search
   );
   const { sort } = useSelector((state: RootState) => state.userManagement);
  const [questionnaireTypeOptions, setQuestionnaireTypeOptions] = useState<string[]>([]);
  // Removed invalid empty array destructuring
  const [industryOptions, setIndustryOptions] = useState<string[]>([]);
  const [industrySizeOptions, setIndustrySizeOptions] = useState<string[]>([]);
  const [complianceOptions, setComplianceOptions] = useState<string[]>([]);
  const [statusOptions, setStatusOptions] = useState<string[]>([]);
  const [deviceOptions, setDeviceOptions] = useState<string[]>([]);
  const [localSearchValue, setLocalSearchValue] = useState(search);



  const [localSearch, setLocalSearch] = useState(qstnrFilters.search);

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 1000),
    [dispatch]
  );

  const setSearchValue = (value: string) => {
    setLocalSearch(value);
    debouncedSearch(value);
  };
  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value); 
  };



  const handleNewQuestionnaire = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const handleEdit = (id: string) => {
    navigate(`/landing/add-question?questionnaireId=${id}`);
  };

  const updateFilter = (key: keyof typeof qstnrFilters, value: string) => {
    dispatch(setFilter({ key, value }));
  };

  const clearFilters = () => {
    dispatch(resetFilters());
  };

  const handleViewChange = (
    _event: React.SyntheticEvent,
    newViewMode: "list" | "grid" | null
  ) => {
    if (!newViewMode) return;
    dispatch(setViewMode(newViewMode));
  };

  const handlePageChange = (page: number) => {
    const validPage = Math.max(1, Math.min(page, totalPages));
    if (validPage !== currentPage) {
      dispatch(setCurrentPage(validPage));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await dispatch(deleteQstnrThunk({ id, axiosInstance }));
      dispatch(clearQstnr());
      dispatch(
        getQstnrThunk({
          filters: qstnrFilters,
          axiosInstance,
          currentPage,
          limit: 5,
        })
      );
    } catch (error) {
      console.error("Error deleting questionnaire:", error);
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      await dispatch(duplicateQstnrThunk({ id, axiosInstance }));
      dispatch(clearQstnr());
      dispatch(
        getQstnrThunk({
          filters: qstnrFilters,
          axiosInstance,
          currentPage,
          limit: 5,
        })
      );
    } catch (error) {
      console.error("Error duplicating questionnaire:", error);
    }
  };

  useEffect(() => {
    dispatch(
      getQstnrThunk({
        filters: qstnrFilters,
        axiosInstance,
        currentPage,
        limit: 5,
        sort: viewMode === "grid" ? sort : { [sortBy as string]: sortOrder },
      })
    );
  }, [qstnrFilters, sort,currentPage, sortBy, sortOrder]);

  return {
    qstnrFilters,
    updateFilter,
    clearFilters,

    handleNewQuestionnaire,
    handleClose,
    open,

    handleEdit,
    handleDelete,
    handleDuplicate,

    handleViewChange,
    viewMode,

    handlePageChange,

    selectedRows,
    setSelectedRows,

    qstnrList,
    dispatch,
    axiosInstance,
    questionnaireTypeOptions,
    setQuestionnaireTypeOptions,
    industryOptions,
    setIndustryOptions,
    industrySizeOptions,
    setIndustrySizeOptions,
    complianceOptions,
    setComplianceOptions,
    statusOptions,
    setStatusOptions,
    deviceOptions,
    setDeviceOptions,
    localSearchValue,
    setLocalSearchValue,
    handleSearchChange,

    currentPage,
    totalPages,
    totalCount,
    // loading: useSelector((state: RootState) => state.defineQstnr.loading),
    localSearch,
    setLocalSearch,
    debouncedSearch,
    setSearchValue,
    sortBy,
    setSortBy,
    sortOrder,
    handleSort
  };
};
