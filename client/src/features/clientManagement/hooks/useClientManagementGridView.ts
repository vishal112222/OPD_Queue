import { useState } from "react";
import { Client } from "../../../redux/clientManagementSlice";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
const useClientManagementGridView = () => {
   const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [selectedClientId, setSelectedClientId] = useState<number | null>(null);
   const clients = useSelector(
      (state: RootState) => state.clientManagement.clients
    );
    const { search, status } = useSelector(
      (state: RootState) => state.clientManagement
    );
    const isDeleteModalOpen = useSelector(
      (state: RootState) => state.clientDeleteModal.isDeleteModalOpen
    );
    const loading = useSelector(
      (state: RootState) => state.clientManagement.loading
    );
  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedClient(null);
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    client: Client
  ) => {
    setAnchorEl(event.currentTarget);
    setSelectedClient(client);
  };
  return {
    handleMenuClose,anchorEl,selectedClient,selectedClientId,setSelectedClientId,handleMenuOpen,clients,search,status,isDeleteModalOpen,loading
  }
}

export default useClientManagementGridView