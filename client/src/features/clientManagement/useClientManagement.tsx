import { useEffect, ChangeEvent, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState, useAppSelector } from "../../redux/store";
import { getLookup } from "../../api/lookup";

import {
  closeAddNewClientModal,
  openAddNewClientModal,
} from "../../redux/AddNewClientSlice";
import {
  fetchClients,
  setViewMode,
  showSnackbar,
  closeSnackbar,
  Client,
  resetFilters,
} from "../../redux/clientManagementSlice";
import useAxios from "../../api/useAxios";
import { AppDispatch } from "../../redux/store";
import {
  addClients,
  updateClient,
  getClientSignedGetUrl,
  getClientSignedUploadUrl,
} from "../../api/client";
import { validateEmail } from "../userManagement/utils/validateEmail";

type SnackbarSeverity = "success" | "error" | "info" | "warning";

const useClientManagement = () => {
  const open = useSelector(
    (state: RootState) => state.clientmodal.isAddClientModalOpen
  );
  const axiosInstance = useAxios();
  const dispatch: AppDispatch = useDispatch();
  const viewMode = useSelector(
    (state: RootState) => state.clientManagement.viewMode
  );
  const editingClient = useSelector(
    (state: RootState) => state.clientmodal.editingClient
  );
  const isEditMode = useSelector(
    (state: RootState) => state.clientmodal.isEditMode
  );
  const clientId = useSelector(
    (state: RootState) => state.clientmodal.clientId
  );

  const snackbar = useSelector(
    (state: RootState) => state.clientManagement.snackbar
  );

  const handleSnackbarClose = () => {
    dispatch(closeSnackbar());
  };

  const showSnackbarMessage = (
    message: string,
    severity: SnackbarSeverity = "info"
  ) => {
    dispatch(showSnackbar({ message, severity }));
    console.log("Snackbar message:", message);
  };

  const [clientName, setClientName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [demography, setDemography] = useState<string>("");
  const [industry, setIndustry] = useState<string>("");
  const [businessEntity, setBusinessEntity] = useState<string>("");
  const [entitySize, setEntitySize] = useState<string>("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");
  const [pocName, setPocName] = useState("");
  const [leadershipName, setLeadershipName] = useState("");
  const [pocContactNumber, setPocContactNumber] = useState("");
  const [leadershipContactNo, setLeadershipContactNo] = useState("");
  const [pocEmailId, setPocEmailId] = useState("");
  const [leadershipEmailId, setLeadershipEmailId] = useState("");
  const [demographyOptions, setDemographyOptions] = useState<string[]>([]);
  const [industryOptions, setIndustryOptions] = useState<string[]>([]);
  const [businessEntityOptions, setBusinessEntityOptions] = useState<string[]>(
    []
  );
  const [entitySizeOptions, setEntitySizeOptions] = useState<string[]>([]);
  const { industrySize, onboarding, search } = useSelector(
    (state: RootState) => state.clientManagement
  );

  const { currentPage } = useAppSelector(
    (state: RootState) => state.clientManagement
  );

  const [updatedFields, setUpdatedFields] = useState<Partial<Client>>({});
  const [openLogoModal, setOpenLogoModal] = useState(false);
  const [selectedLogoFile, setSelectedLogoFile] = useState<File | null>(null);
  const [isUploadingLogo, setIsUploadingLogo] = useState(false);
  const [logoPreviewUrl, setLogoPreviewUrl] = useState<string | null>(null);
  const [uploadedLogoKey, setUploadedLogoKey] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [pocNumberError, setPocNumberError] = useState("");
  const [leadershipNumberError, setLeadershipNumberError] = useState("");
  const [websiteError, setWebsiteError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const categories = ["Demography", "Size", "BusinessEntity", "Industry"];

        const responses = await Promise.all(
          categories.map((category) => getLookup(category, axiosInstance))
        );

        setDemographyOptions(responses[0]);
        setEntitySizeOptions(responses[1]);
        setBusinessEntityOptions(responses[2]);
        setIndustryOptions(responses[3]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }
    resetFilters();
    fetchData();
  }, [
    axiosInstance,
    setBusinessEntityOptions,
    setDemographyOptions,
    setEntitySizeOptions,
    setIndustryOptions,
  ]);

  useEffect(() => {
    const fetchLogoPreview = async () => {
      if (companyLogo && isEditMode) {
        try {
          const response = await getClientSignedGetUrl(
            axiosInstance,
            companyLogo
          );
          setLogoPreviewUrl(response.data.signedUrl);
        } catch (error) {
          console.error("Error fetching logo preview:", error);
          setLogoPreviewUrl(null);
        }
      } else if (!companyLogo) {
        setLogoPreviewUrl(null);
      }
    };
    fetchLogoPreview();
  }, [companyLogo, isEditMode, axiosInstance]);

  // Handle file selection
  const handleLogoFileSelect =async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) {
      const validTypes = ["image/jpeg", "image/jpg", "image/png"];
      if (!validTypes.includes(file.type)) {
        dispatch(
          showSnackbar({
            message: "Please select a valid image file (JPG, PNG)",
            severity: "warning",
          })
        );
        return;
      }

       if (file.size === 0) {
    dispatch(
      showSnackbar({
        message: "File is empty",
        severity: "error",
      })
    );
    return;
  }


   if (file.type === "text/plain") {
    const text = await file.text();

    const scriptPattern =
      /<script|<\/script>|javascript:|onerror=|onload=/i;

    if (scriptPattern.test(text)) {
      dispatch(
        showSnackbar({
          message: "Script content detected — upload blocked",
          severity: "error",
        })
      );
      return;
    }
  }

      const maxSize = 200 * 1024; // 200KB in bytes
      if (file.size > maxSize) {
        dispatch(
          showSnackbar({
            message: "File size must be less than 200KB",
            severity: "warning",
          })
        );
        return;
      }

      setSelectedLogoFile(file);
      const previewUrl = URL.createObjectURL(file);
      setLogoPreviewUrl(previewUrl);
    }
  };

  // Handle logo upload to S3
  const handleLogoUpload = async () => {
    if (!selectedLogoFile) {
      dispatch(
        showSnackbar({
          message: "Please select a file to upload.",
          severity: "warning",
        })
      );
      return;
    }

    setIsUploadingLogo(true);

    try {
      const response = await getClientSignedUploadUrl(
        axiosInstance,
        selectedLogoFile.name,
        selectedLogoFile.type
      );

      const signedUrl = response.data.signedUrl;
      const fileKey = response.data.fileUrl;

      if (!signedUrl || !fileKey) {
        throw new Error("Signed URL or file key missing from response");
      }

      const uploadResponse = await fetch(signedUrl, {
        method: "PUT",
        headers: {
          "Content-Type": selectedLogoFile.type,
        },
        body: selectedLogoFile,
      });

      if (!uploadResponse.ok) {
        throw new Error(
          `S3 upload failed with status: ${uploadResponse.status}`
        );
      }

      setUploadedLogoKey(fileKey);
      setCompanyLogo(fileKey);
      handleFieldChange("companyLogo", fileKey);

      dispatch(
        showSnackbar({
          message: "Logo uploaded successfully!",
          severity: "success",
        })
      );

      setOpenLogoModal(false);

      const previewResponse = await getClientSignedGetUrl(
        axiosInstance,
        fileKey
      );
      setLogoPreviewUrl(previewResponse.data.signedUrl);
    } catch (error) {
      console.error("Error uploading logo:", error);
      dispatch(
        showSnackbar({
          message: "Failed to upload logo. Please try again.",
          severity: "error",
        })
      );
    } finally {
      setIsUploadingLogo(false);
      setSelectedLogoFile(null);
    }
  };

  // Handle modal close
  const handleLogoModalClose = () => {
    setOpenLogoModal(false);
    setSelectedLogoFile(null);

    if (!uploadedLogoKey && isEditMode && companyLogo) {
      const fetchOriginalPreview = async () => {
        try {
          const response = await getClientSignedGetUrl(
            axiosInstance,
            companyLogo
          );
          setLogoPreviewUrl(response.data.signedUrl);
        } catch {
          setLogoPreviewUrl(null);
        }
      };
      fetchOriginalPreview();
    } else if (!uploadedLogoKey) {
      setLogoPreviewUrl(null);
    }
  };

  // Cleanup object URLs on unmount
  useEffect(() => {
    return () => {
      if (logoPreviewUrl && logoPreviewUrl.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreviewUrl);
      }
    };
  }, [logoPreviewUrl]);

  const handleFieldChange = (field: string, value: string) => {
    setUpdatedFields((prev) => ({ ...prev, [field]: value }));
    // Also update the individual field state if needed
  };

  const handleNewClient = () => {
    dispatch(openAddNewClientModal());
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
    setLeadershipContactNo("");
    setLeadershipEmailId("");
    setLeadershipName("");
    setPocEmailId("");
    resetFilters();
    dispatch(closeAddNewClientModal());
    dispatch(
      fetchClients({
        axiosInstance,
        page: currentPage,
        limit: 5,
        filters: { onboarding, industry, industrySize, status, search },
      })
    );
  };

  const handleAddNewClientClick = () => {
    dispatch(openAddNewClientModal());
  };

  const handleAddNewClientClose = () => {
    dispatch(closeAddNewClientModal());
  };

  const handleViewChange = (newViewMode: "list" | "grid" | null) => {
    if (newViewMode) {
      dispatch(setViewMode(newViewMode));
    }
  };

  const handleCreateClient = async () => {
    const REQUIRED_FIELDS = [
      { key: "clientName", label: "Client name" },
      { key: "businessName", label: "Doing business as (DBA)" },
      { key: "demography", label: "Demography" },
      { key: "industry", label: "Industry" },
      { key: "businessEntity", label: "Business entity" },
      { key: "websiteLink", label: "Website link" },
      { key: "pocName", label: "Client POC name" },
      { key: "pocContactNumber", label: "Client POC contact number" },
      { key: "pocEmailId", label: "Client POC email id" },
      { key: "leadershipName", label: "Client leadership name" },
      { key: "leadershipContactNo", label: "Client leadership contact number" },
      { key: "leadershipEmailId", label: "Client leadership email id" },
    ];

    const valuesMap: Record<string, unknown> = {
      clientName,
      businessName,
      demography,
      industry,
      businessEntity,
      websiteLink,
      pocName,
      pocContactNumber,
      pocEmailId,
      leadershipName,
      leadershipContactNo,
      leadershipEmailId,
    };

    for (const field of REQUIRED_FIELDS) {
      const value = valuesMap[field.key];

      if (!value || value.toString().trim() === "") {
        showSnackbarMessage(`${field.label} is required`, "error");
        return;
      }
    }


    if (pocContactNumber.length !== 10) {
      showSnackbarMessage("Enter 10 digit number for POC contact", "error");
      return;
    }

    if (leadershipContactNo.length !== 10) {
      showSnackbarMessage(
        "Enter 10 digit number for Leadership contact",
        "error"
      );
      return;
    }

    const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,6}(\/\S*)?$/i;

    if (websiteLink && !urlRegex.test(websiteLink)) {
      showSnackbarMessage("Enter a valid website URL", "error");
      return;
    }

   
    if (!validateEmail(pocEmailId)) {
      showSnackbarMessage("Enter valid POC email id", "error");
      return;
    }

    if (!validateEmail(leadershipEmailId)) {
      showSnackbarMessage("Enter valid leadership email id", "error");
      return;
    }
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
      leadershipContactNo,
      leadershipEmailId,
      leadershipName,
    };

    try {
      if (isEditMode) {
        if (clientId) {
          await updateClient(axiosInstance, clientId, updatedFields as Client);
          resetFilters();
          showSnackbarMessage("Client updated successfully", "success");
          setUpdatedFields({});
        } else {
          console.error("Client ID is undefined. Cannot update client.");
          showSnackbarMessage(
            "Client ID is undefined. Cannot update client.",
            "error"
          );
          return;
        }
      } else {
        await addClients(axiosInstance, clientData);
        showSnackbarMessage("New Client Added Successfully", "success");
      }

      dispatch(
        fetchClients({
          axiosInstance,
          page: currentPage,
          limit: 5,
          filters: { onboarding, industry, industrySize, status, search },
        })
      );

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
      setLeadershipContactNo("");
      setLeadershipEmailId("");
      setLeadershipName("");

      handleClose();
    } catch (error) {
      console.error("Error creating/updating client:", error);
      if ((error as { status?: number }).status === 409) {
        showSnackbarMessage("Duplicate record found.", "error");
      } else {
        showSnackbarMessage(
          "Error processing client data. Please try again.",
          "error"
        );
      }
    }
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
      setLeadershipContactNo(editingClient.leadershipContactNo || "");
      setLeadershipEmailId(editingClient.leadershipEmailId || "");
      setLeadershipName(editingClient.leadershipName || "");
    }
  }, [editingClient, isEditMode]);

  return {
    handleNewClient,
    handleClose,
    open,
    selectedLogoFile,
    setOpenLogoModal,
    logoPreviewUrl,
    handleLogoModalClose,
    handleLogoUpload,
    handleLogoFileSelect,
    websiteError,
    setWebsiteError,
    leadershipNumberError,
    setLeadershipNumberError,
    pocNumberError,
    setPocNumberError,
    fileInputRef,
    isUploadingLogo,
    openLogoModal,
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
    isEditMode,
    snackbar,
    handleSnackbarClose,
    showSnackbar: showSnackbarMessage,
    demographyOptions,
    setDemographyOptions,
    entitySizeOptions,
    setEntitySizeOptions,
    businessEntityOptions,
    setBusinessEntityOptions,
    industryOptions,
    setIndustryOptions,
    handleFieldChange,
    leadershipContactNo,
    leadershipEmailId,
    leadershipName,
    setLeadershipContactNo,
    setLeadershipEmailId,
    setLeadershipName,
  };
};

export default useClientManagement;
