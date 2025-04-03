import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import {
    addClient,
  closeAddNewClientModal,
  openAddNewClientModal,
} from "../../redux/AddNewClientSlice";
import { setViewMode } from "../../redux/clientManagementSlice";
import useAxios from "../../api/useAxios";
import { AppDispatch } from "../../redux/store";
const useClientManagement = () => {
  const dispatch:AppDispatch = useDispatch();
  const viewMode = useSelector(
    (state: RootState) => state.clientManagement.viewMode
  );
  const clients = useSelector(
    (state: RootState) => state.clientManagement.clients
  );

  const [open, setOpen] = useState(false);

  const [clientName, setClientName] = useState("");
  const [email, setemail] = useState("");
  const [status, setStatus] = useState("");
  const [location, setlocation] = useState("");
  const [onboardDate, setOnboardDate] = useState(new Date());
  const [address, setAddress] = useState("");
  const axiosInstance = useAxios();
  const handleNewClient = () => {
    setOpen(true);
  };




  

  const handleClose = () => {
    setOpen(false);
  };

  const handleAddNewClientClick = () => {
    dispatch(openAddNewClientModal());
  };

  const handleAddNewClientClose = () => {
    dispatch(closeAddNewClientModal());
  };

  const handleViewChange = (
    // event: React.MouseEvent<HTMLElement>,
    newViewMode: "list" | "grid" | null
  ) => {
    if (newViewMode) {
      dispatch(setViewMode(newViewMode));
    }
  };

  const handleCreateClient = () => {
     if (!clientName || !email || !status || !location || !address) {
       alert("Please fill in all required fields.");
       return;
     }
 
     const clientData = {
       clientName,
       onboardDate: onboardDate.toISOString().split("T")[0],
       location,
       email,
       address,
       status,
     };
 
     console.log("Client Data before dispatching: ", clientData);
 
     try {
       dispatch(addClient({ clientData, axiosInstance }));
       console.log("Dispatch completed");
       dispatch(closeAddNewClientModal());
       handleAddNewClientClose();
       setClientName("");
       setemail("");
       setStatus("");
       setAddress("");
       setlocation("");
       setOnboardDate(new Date());
     } catch (error) {
       alert(`Failed to create client: ${error}`);
     }
   };
   
  return {
    handleNewClient,
    handleClose,
    open,
    handleViewChange,
    viewMode,
    handleAddNewClientClick,
    handleAddNewClientClose,
    clients,
    clientName,
    setClientName,
    email,
    setemail,
    status,
    setStatus,
    location,
    setlocation,
    onboardDate,
    setOnboardDate,
    address,
    setAddress,
    handleCreateClient,
  };
};

export default useClientManagement;
