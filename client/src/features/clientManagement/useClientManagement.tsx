import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import {
  closeAddNewClientModal,
  openAddNewClientModal,
} from "../../redux/AddNewClientSlice";
import {fetchClients, setViewMode } from "../../redux/clientManagementSlice";
import useAxios from "../../api/useAxios";
import { AppDispatch } from "../../redux/store";
import { addClients, updateClient } from "../../api/client";
import useClientManagementTable from "./hooks/useClientManagementTable";
const useClientManagement = () => {
  const dispatch: AppDispatch = useDispatch();
  const viewMode = useSelector(
    (state: RootState) => state.clientManagement.viewMode
  );
   const editingClient = useSelector((state: RootState) => state.clientmodal.editingClient);
  const isEditMode = useSelector((state: RootState) => state.clientmodal.isEditMode);
  const clientId = useSelector((state: RootState) => state.clientmodal.clientId);
  const {showSnackbar} = useClientManagementTable();

 
  const [open, setOpen] = useState(false);
  const [clientName, setClientName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [demography, setDemography] = useState<string>("");
  const [industry, setIndustry] = useState<string>("");
  const [businessEntity, setBusinessEntity] = useState<string>("");
  const [entitySize, setEntitySize] = useState<string>("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");
  const [pocName, setPocName] = useState("");
  const [pocContactNumber, setPocContactNumber] = useState("");
  const [pocEmailId, setPocEmailId] = useState("");
  const axiosInstance = useAxios();

  const handleNewClient = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setClientName("");
    setBusinessName("");
    setDemography("");
    setIndustry("");
    setBusinessEntity("");
    setEntitySize("");
    setWebsiteLink("");
    setCompanyLogo("");
    setPocName("");
    setPocContactNumber("");
    setPocEmailId("");
    dispatch(closeAddNewClientModal());
    dispatch(fetchClients(axiosInstance));
  };

  const handleAddNewClientClick = () => {
    dispatch(openAddNewClientModal());
  };

  const handleAddNewClientClose = () => {
    dispatch(closeAddNewClientModal());
    
  };

  const handleViewChange = (
    newViewMode: "list" | "grid" | null
  ) => {
    if (newViewMode) {
      dispatch(setViewMode(newViewMode));
    }
  };

  const handleCreateClient = () => {
    const clientData = {
      clientName,
      businessName,
      demography,
      industry,
      businessEntity,
      entitySize,
      websiteLink,
      companyLogo,
      pocName,
      pocContactNumber,
      pocEmailId,
    };
    if(isEditMode){
      if (clientId) {
        updateClient(axiosInstance, clientId, clientData);
        showSnackbar("Client updated successfully", "success");
        console.log("clientData", clientData);
      } else {
        console.error("Client ID is undefined. Cannot update client.");
        showSnackbar("Client ID is undefined. Cannot update client.", "error");
      }
      
    }else{
      addClients(axiosInstance, clientData);
      showSnackbar("New Client Added Successfully", "success");
    }
    dispatch(fetchClients(axiosInstance));
    setClientName("");
    setBusinessName("");
    setDemography("");
    setIndustry("");
    setBusinessEntity("");
    setEntitySize("");
    setWebsiteLink("");
    setCompanyLogo("");
    setPocName("");
    setPocContactNumber("");
    setPocEmailId("");
    handleClose();
  };

  useEffect(() => {
    if (editingClient && isEditMode) {
      setClientName(editingClient.clientName || "");
      setBusinessName(editingClient.businessName || "");
      setDemography(editingClient.demography || "");
      setIndustry(editingClient.industry || "");
      setBusinessEntity(editingClient.businessEntity || "");
      setEntitySize(editingClient.entitySize || "");
      setWebsiteLink(editingClient.websiteLink || "");
      setCompanyLogo(editingClient.companyLogo || "");
      setPocName(editingClient.pocName || "");
      setPocContactNumber(editingClient.pocContactNumber || "");
      setPocEmailId(editingClient.pocEmailId || "");
    }
  }, [editingClient, isEditMode]);

  return {
    handleNewClient,
    handleClose,
    open,
    handleViewChange,
    viewMode,
    handleAddNewClientClick,
    handleAddNewClientClose,
    clientName,
    setClientName,
    businessName,
    setBusinessEntity,
    demography,
    setDemography,
    industry,
    setIndustry,
    businessEntity,
    entitySize,
    setEntitySize,
    websiteLink,
    setWebsiteLink,
    companyLogo,
    setCompanyLogo,
    pocName,
    setPocName,
    pocContactNumber,
    setPocContactNumber,
    pocEmailId,
    setPocEmailId,
    setBusinessName,
    handleCreateClient,
    isEditMode
  };
};

export default useClientManagement;
