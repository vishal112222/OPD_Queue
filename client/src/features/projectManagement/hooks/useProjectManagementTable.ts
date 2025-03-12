import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { selectFilteredProjects } from "../../../redux/projectManagementSlice";

export const useProjectManagementTable = () => {
    const filteredProjects = useSelector(selectFilteredProjects);
    const currentPage = useSelector((state: RootState) => state.projectManagement.currentPage);
    const rowsPerPage = useSelector((state: RootState) => state.projectManagement.rowsPerPage);

    const totalPages = Math.ceil(filteredProjects.length / rowsPerPage);

    const currentPageData = filteredProjects.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );
    console.log("Projects in current page data:", currentPageData);
    return { projects: filteredProjects, currentPageData, totalPages, currentPage, rowsPerPage };
}

export default useProjectManagementTable;