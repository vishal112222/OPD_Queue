import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import { selectAllQuestionnaires, selectSelectedQuestionnaires } from "../../../../redux/salesScopingSlice";

export const useSalesScoping = (pageSize: number) => {
  const allQuestionnaires = useSelector(selectAllQuestionnaires);
  const selectedQuestionnaires = useSelector(selectSelectedQuestionnaires);
  const memoizedAllData = useMemo(() => allQuestionnaires || [], [allQuestionnaires]);
  const memoizedSelectedData = useMemo(() => selectedQuestionnaires || [], [selectedQuestionnaires]);

  const [currentPageAll, setCurrentPageAll] = useState(1);
  const [currentPageSelected, setCurrentPageSelected] = useState(1);
  const totalItemsAll = memoizedAllData.length;
  const totalPagesAll = Math.ceil(totalItemsAll / pageSize);

  const totalItemsSelected = memoizedSelectedData.length;
  const totalPagesSelected = Math.ceil(totalItemsSelected / pageSize);

  const paginatedAllData = useMemo(() => {
    const startIndex = (currentPageAll - 1) * pageSize;
    return memoizedAllData.slice(startIndex, startIndex + pageSize);
  }, [memoizedAllData, currentPageAll, pageSize]);

  const paginatedSelectedData = useMemo(() => {
    const startIndex = (currentPageSelected - 1) * pageSize;
    return memoizedSelectedData.slice(startIndex, startIndex + pageSize);
  }, [memoizedSelectedData, currentPageSelected, pageSize]);

  return {
    paginatedAllData,
    paginatedSelectedData,
    currentPageAll,
    currentPageSelected,
    totalPagesAll,
    totalPagesSelected,
    totalItemsAll,
    totalItemsSelected,
    setCurrentPageAll,
    setCurrentPageSelected,
  };
};
