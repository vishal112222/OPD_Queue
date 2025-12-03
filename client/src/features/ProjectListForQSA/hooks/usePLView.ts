import { useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { selectFilteredProjects } from "../../../redux/plSlice";
import { AppDispatch, RootState, useAppSelector } from "../../../redux/store";

export const usePLView = (pageSize: number) => {
 const dispatch = useDispatch<AppDispatch>();
  const filteredProjects = useSelector(selectFilteredProjects);
  const memoizedFilteredProjects = useMemo(() => filteredProjects || [], [filteredProjects]);
  const [currentPage, setCurrentPage] = useState(1);
  const totalItems = memoizedFilteredProjects.length;
  const totalPages = Math.ceil(totalItems / pageSize);
    const [sortBy, setSortBy] = useState<string | null>(null);
const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

    const loginUser = useSelector((state: RootState) => state.login.user);
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return memoizedFilteredProjects.slice(startIndex, startIndex + pageSize);
  }, [memoizedFilteredProjects, currentPage, pageSize]);
  const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
const { projectStatus, ongoingProjects, search } = useAppSelector(
    (state: RootState) => state.projectManagement
  );
  const handleSort = (key: string) => {
    setSortBy(key);
    setSortOrder((prev) => (prev === "asc" ? "desc" : "asc"));
  };
  return {handleSort, sortBy,sortOrder,paginatedData,loginUser,dispatch,projectStatus, ongoingProjects, search, projects,currentPage, totalPages, totalItems, setCurrentPage };
};
