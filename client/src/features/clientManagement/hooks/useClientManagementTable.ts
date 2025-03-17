import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { selectFilteredClients } from "../../../redux/clientManagementSlice";

export const useClientManagementTable = () => {
    const filteredClients = useSelector(selectFilteredClients);
    const currentPage = useSelector((state: RootState) => state.clientManagement.currentPage);
    const rowsPerPage = useSelector((state: RootState) => state.clientManagement.rowsPerPage);

    const totalPages = Math.ceil(filteredClients.length / rowsPerPage);

    const currentPageData = filteredClients.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );
    // console.log("Clients in current page data:", currentPageData);
  return { clients: filteredClients, currentPageData, totalPages, currentPage, rowsPerPage };
}

export default useClientManagementTable;
