import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { useState } from "react";
import useAxios from "../../../api/useAxios";

export const useClientManagementTable = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
    const filteredClients = useSelector((state:RootState) => state.clientManagement.clients);
    const currentPage = useSelector((state: RootState) => state.clientManagement.currentPage);
    const rowsPerPage = useSelector((state: RootState) => state.clientManagement.rowsPerPage);
     const { search, status, clients } = useSelector((state: RootState) => state.clientManagement);
    const isDeleteModalOpen = useSelector(
      (state: RootState) => state.clientDeleteModal.isDeleteModalOpen
    );
    const { loading, error } = useSelector(
        (state: RootState) => state.clientManagement
      );

    const [selectedClientId, setSelectedClientId] = useState<string | null>(null);

    const totalPages = Math.ceil(filteredClients.length / rowsPerPage);

    const currentPageData = filteredClients.slice(
        (currentPage - 1) * rowsPerPage,
        currentPage * rowsPerPage
    );
    const filteredClientData = clients.filter((client) => {
      const matchesSearch = client.clientName.toLowerCase().includes(search.toLowerCase());
      const matchesStatus = status ? client.status === status : true;
      return matchesSearch && matchesStatus;
    });
    const paginatedData = filteredClientData.slice(
      (currentPage - 1) * rowsPerPage,
      currentPage * rowsPerPage
    );
  
  
    // console.log("Clients in current page data:", currentPageData);
  return { clients: filteredClients, currentPageData, totalPages,loading,error, currentPage, rowsPerPage,isDeleteModalOpen,dispatch,axiosInstance ,selectedClientId,setSelectedClientId,filteredClientData,paginatedData};
}

export default useClientManagementTable;
