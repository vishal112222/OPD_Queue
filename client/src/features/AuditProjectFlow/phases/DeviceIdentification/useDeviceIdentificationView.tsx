import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  selectActiveTab,
  selectSearchTerm,
  selectIsModalOpen,
} from "../../../../redux/deviceIdentificationSlice";
import {
  device,
  fetchProjectById,
  PaginatedProjectResponse,
  scopingQSTRNR,
} from "../../../../redux/projectManagementSlice";
import { RootState, useAppDispatch } from "../../../../redux/store";
import { addDevice, deviceLookUp, fetchProjectDevices } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import { createAEStakeHolder, getQuestionnaires } from "../../../../api/qstnr";
import { setSelectedProject } from "../../../../redux/projectViewSlice";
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

  const loginUser = useSelector((state: RootState) => state.login.user);

  const axiosInstance = useAxios();
  const dispatch = useAppDispatch();

  const fetchDevices = async () => {
    const res = await fetchProjectDevices(axiosInstance, selectedProject?._id as string);
    setDevices(res);
    return res;
  };

  useEffect(() => {
    fetchDevices();
  }, []);
  
  const addNewDevice = async (device: device) => {
    try {
      if (selectedProject?._id) {
        device.projectId = selectedProject._id
        const response = await addDevice(
          axiosInstance,
          device
        );
        const updatedProjects: PaginatedProjectResponse = await dispatch(
          fetchProjectById({ axiosInstance, userId: loginUser?.id as string, role: loginUser?.roles as string[], page: currentPage, limit:5})
        ).unwrap();
       
        const updatedProject = updatedProjects.projects.find(
          (project) => project._id === selectedProject._id
        )!;
        const updatedDevices = await fetchDevices();
        if (updatedProject) {
          const updatedSelectedProject = {
            ...selectedProject,
            device: updatedDevices
          };
          dispatch(setSelectedProject(updatedSelectedProject));
          dispatch(showSnackbar({ message: response.message, severity: "success" }));
          setDevices(updatedDevices || []);
          setFilteredDevices(updatedProject.device || []);
        }
        return response;
        }
    } catch (error) {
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

  const [filteredDevices, setFilteredDevices] = useState<device[]>(selectedProject?.device || []);

 useEffect(() => {
  if (filteredCategory === "All") {
    setFilteredDevices(devices);
  } else {
    setFilteredDevices(devices.filter((d) => d.deviceType === filteredCategory));
  }
  console.log("These are the devices and filtered category", filteredCategory, devices)
}, [devices, filteredCategory]);

  const handleCategoryChange = (value: string) => {
    setFilteredCategory(value);
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = () => {
    if (deleteId) {
      deleteDevice(deleteId);
      setDeleteId(null);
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
    setFilteredDevices(selectedProject?.device || []);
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

  const handleSendClick = async ()=>{
    try {
     const uniqueStakeholders: string[] = Array.isArray(filteredDevices)
        ? [...new Set(
            filteredDevices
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
    filteredCategory,
    setFilteredCategory,
    filteredDevices,
    handleCategoryChange,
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
    setSnackbar
  };
};
