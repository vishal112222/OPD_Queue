import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { setFilter } from "../../../redux/plSlice";
import { useCallback, useState } from "react";
import { setOngoingProjectsFilter, setSearchFilter } from "../../../redux/projectManagementSlice";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { setView } from "../../../redux/viewSlice";

export const usePLFilters = () => {
  const dispatch = useDispatch();
    const { projectStatus } = useSelector(
      (state: RootState) => state.projectManagement
    );
    
      const [selectedTimeline, setSelectedTimeline] = useState<string>("");
  const search = useSelector(
      (state: RootState) => state.projectManagement.search
    );
  const filters = useSelector((state: RootState) => state.pl.filters);
  const handleFilterChange = (key: keyof typeof filters, value: string) => {
    dispatch(setFilter({ key, value }));
  };
    const currentView = useSelector((state: RootState) => state.view.currentView);

  const handleViewChange = (view: 'list' | 'grid') => {
    dispatch(setView(view));
  };

const calculateDateRanges = () => {
  return {
    lastWeek: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    lastMonth: new Date(
      new Date().setMonth(new Date().getMonth() - 1)
    ).toISOString(),
    lastSixMonths: new Date(
      new Date().setMonth(new Date().getMonth() - 6)
    ).toISOString(),
  };
};
  const dateRanges = calculateDateRanges();
  const handleOngoingProjectsChange = (value: string) => {
    setSelectedTimeline(value);

    let dateValue = "";
    if (value === "Last week") dateValue = dateRanges.lastWeek;
    else if (value === "Last month") dateValue = dateRanges.lastMonth;
    else if (value === "Last 6 months") dateValue = dateRanges.lastSixMonths;

    dispatch(setOngoingProjectsFilter(dateValue));
  };
  const [localSearchValue, setLocalSearchValue] = useState(search);

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 1000),
    [dispatch]
  );
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };
  return { filters,handleViewChange,currentView, handleFilterChange,calculateDateRanges,dispatch,projectStatus ,selectedTimeline, setSelectedTimeline,handleOngoingProjectsChange,localSearchValue, setLocalSearchValue, debouncedSearch, handleSearchChange };
};
