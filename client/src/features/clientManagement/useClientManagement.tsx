import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import {
  closeAddNewClientModal,
  openAddNewClientModal,
} from "../../redux/AddNewClientSlice";
import { setViewMode } from "../../redux/clientManagementSlice";
import useAxios from "../../api/useAxios";
import { AppDispatch } from "../../redux/store";
import { addClients } from "../../api/client";
const useClientManagement = () => {
  const dispatch: AppDispatch = useDispatch();
  const viewMode = useSelector(
    (state: RootState) => state.clientManagement.viewMode
  );
 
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
    dispatch(closeAddNewClientModal());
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
    console.log("clientData", clientData);
    addClients(axiosInstance, clientData);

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

    // Close modal
    handleClose();
  };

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
  };
};

export default useClientManagement;
