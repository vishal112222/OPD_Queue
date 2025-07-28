import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  selectActiveTab,
  selectSearchTerm,
  selectIsModalOpen,
} from "../../../../redux/deviceIdentificationSlice";
import {
  device,
  scopingQSTRNR,
} from "../../../../redux/projectManagementSlice";
import { RootState, useAppDispatch } from "../../../../redux/store";
import { addDevice, deviceLookUp, fetchProjectDevices, deleteDeviceFromProject } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import { createAEStakeHolder, getQuestionnaires, getQstnrQuestions } from "../../../../api/qstnr";
import { showSnackbar } from "../../../../redux/phaseSlice";
export interface DeviceOption {
  label: string;
  value: string;
}

export const useDeviceIdentification = () => {
  const activeTab = useSelector(selectActiveTab);
  const searchTerm = useSelector(selectSearchTerm);
  const isModalOpen = useSelector(selectIsModalOpen);
  const projectDevices = useSelector(
    (state: RootState) => state.projectView.selectedProject?.device ?? []
  );
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const [devices, setDevices] = useState<device[]>([]);
  const [filteredCategory, setFilteredCategory] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(4);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deviceRefName, setDeviceRefName] = useState("");
  const [deviceType, setdeviceType] = useState("");
  const [primaryAEStakeholder, setPrimaryAEStakeholder] = useState<string[]>([]);
  const [department, setDepartment] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [questionnaires, setQuestionnaires] = useState<scopingQSTRNR[]>([]);
  const [questionnaire, setQuestionnaire] = useState<scopingQSTRNR>();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error',
  });

  // Questionnaire modal state and logic
  const [openQstnModal, setOpenQstnModal] = useState(false);
  const [qstnList, setQstnList] = useState<
    { text: string; choices?: { value: string }[] }[]
  >([]);
  const [qstnLoading, setQstnLoading] = useState(false);
  const [qstnError, setQstnError] = useState<string | null>(null);
  const [qstnIndex, setQstnIndex] = useState(0);

  const axiosInstance = useAxios();
  const dispatch = useAppDispatch();

  // Fetch devices from backend with pagination, search, and filters
  const fetchDevices = async () => {
    if (!selectedProject?._id) return;
    const res = await fetchProjectDevices(axiosInstance, selectedProject._id, {
      page: currentPage,
      limit: rowsPerPage,
      search: searchTerm,
      deviceType: filteredCategory,
      // department: department, // Add if you want department filter
    });
    setDevices(res.devices);
    setTotalPages(res.totalPages);
    setTotalCount(res.totalCount);
    return res;
  };

  useEffect(() => {
    fetchDevices();
  }, [selectedProject?._id, currentPage, rowsPerPage, searchTerm, filteredCategory]);
  
  const addNewDevice = async (device: device) => {
    try {
      if (selectedProject?._id) {
        device.projectId = selectedProject._id
        const response = await addDevice(
          axiosInstance,
          device
        );
          dispatch(showSnackbar({ message: response.message, severity: "success" }));
          setDevices(prev => [...prev, response.audit]);
          // setFilteredDevices(prev => [...prev,  response.audit]); // Removed
        }
      }
    catch (error) {
      console.error("Error occurred while adding device", error);
    }

    setDeviceRefName("");
    setdeviceType("");
    setQuestionnaire(undefined);
    setDepartment("");
    setPrimaryAEStakeholder([]);
    setIpAddress("");
  };

  const deleteDevice = (deviceRefName: string) => {
    setDevices((prev) => prev.filter((d) => d.deviceRefName !== deviceRefName));
  };

  const handleCategoryChange = (value: string) => {
    setFilteredCategory(value);
    setCurrentPage(1); // Reset to first page on filter change
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (deleteId && selectedProject?._id) {
      try {
        await deleteDeviceFromProject(axiosInstance, selectedProject._id, deleteId);
        setDevices((prev) => prev.filter((d) => d.deviceRefName !== deleteId));
        setSnackbar({
          open: true,
          message: "Device deleted successfully.",
          severity: "success",
        });
      } catch {
        setSnackbar({
          open: true,
          message: "Failed to delete device.",
          severity: "error",
        });
      } finally {
        setDeleteId(null);
      }
    }
  };

  const [deviceOptions, setDeviceOptions] = useState<DeviceOption[]>([]);

  const fetchDeviceOptions = async () => {
    try {
      const res = await deviceLookUp(axiosInstance);
      const lookupValues = res.data?.[0]?.values || [];

      const formattedOptions = lookupValues.map((item: { name: string }) => ({
        label: item.name,
        value: item.name,
      }));

    setDeviceOptions(formattedOptions);
  } catch (err) {
    console.error("Error loading device options", err);
  }
};

  useEffect(() => {
    fetchDeviceOptions();
    // setFilteredDevices(selectedProject?.device || []); // Removed
    setDevices(selectedProject?.device || [])
  }, [selectedProject?.device]);

  const handleDeviceCategoryChange = (selected: string) => {
    fetchQuestionnaires(selected);
  };

  const fetchQuestionnaires = async (deviceType: string) => {
    try {
      const filters = {
        phase: "Assessment",
        deviceType: deviceType,
      };
      const response = await getQuestionnaires(filters, axiosInstance);
      setQuestionnaires(response.data || []);
    } catch (error) {
      console.error("Failed to fetch questionnaires", error);
    }
  };

  console.log("These are the questionnaires", questionnaires)
  const questionnaireOptions = questionnaires.map((q: scopingQSTRNR) => ({
    label: q.title,
    value: q.id,
  }));

  const handlePlayClick = async (questionnaireId?: string) => {
    if (!questionnaireId) return;
    setQstnLoading(true);
    setQstnError(null);
    setOpenQstnModal(true);
    try {
      const res = await getQstnrQuestions(questionnaireId, axiosInstance);
      setQstnList(res.questions || []);
      setQstnIndex(0);
    } catch {
      setQstnError("Failed to load questionnaire");
    } finally {
      setQstnLoading(false);
    }
  };

  const handleSendClick = async ()=>{
    try {
     const uniqueStakeholders: string[] = Array.isArray(devices)
        ? [...new Set(
            devices
              .map(device => device.primaryAEStakeholderId)
              .filter((id): id is string => typeof id === 'string' && id.trim() !== '')
          )]
        : [];
      if(selectedProject?._id) {
       
        const response = await createAEStakeHolder(axiosInstance,uniqueStakeholders,selectedProject?._id);
        if(response)
        {
          setSnackbar({
            open: true,
            message: "Send Succesfully",
            severity: "success",
          });
        }
        else {
          setSnackbar({
            open: true,
            message: "Please fill out all fields",
            severity: "error",
          });
        }
       
      }
     
    } catch (error) {
      console.error("Failed to fetch questionnaires", error);
    }

  }

  return {
    activeTab,
    searchTerm,
    isModalOpen,
    projectDevices,
    currentPage,
    setCurrentPage,
    rowsPerPage,
    setRowsPerPage,
    totalPages,
    totalCount,
    filteredCategory,
    handleCategoryChange,
    deleteId,
    setDeleteId,
    deviceRefName,
    setDeviceRefName,
    deviceType,
    setdeviceType,
    questionnaire,
    setQuestionnaire,
    primaryAEStakeholder,
    setPrimaryAEStakeholder,
    department,
    setDepartment,
    ipAddress,
    setIpAddress,
    devices,
    addNewDevice,
    deleteDevice,
    handleDeleteClick,
    confirmDelete,
    selectedProject,
    deviceOptions,
    setDeviceOptions,
    handleDeviceCategoryChange,
    questionnaireOptions,
    questionnaires,
    handleSendClick,
    snackbar, 
    setSnackbar,
    handlePlayClick,
    openQstnModal,
    setOpenQstnModal,
    qstnList,
    qstnLoading,
    qstnError,
    qstnIndex,
    setQstnIndex,
  };
};
