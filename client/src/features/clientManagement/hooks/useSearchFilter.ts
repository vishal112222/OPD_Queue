import { useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { setSearchFilter } from "../../../redux/clientManagementSlice";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";

export const useSearchFilter = () => {
  const dispatch = useDispatch();
  const search = useSelector(
    (state: RootState) => state.clientManagement.search
  );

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

  const resetSearch = () => {
    setLocalSearchValue("");
    dispatch(setSearchFilter(""));
  };

  return { localSearchValue, handleSearchChange, resetSearch };
};
