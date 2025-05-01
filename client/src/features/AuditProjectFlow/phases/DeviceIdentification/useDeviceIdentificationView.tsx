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
  Project,
} from "../../../../redux/projectManagementSlice";
import { RootState, useAppDispatch } from "../../../../redux/store";
import { addDevice, deviceLookUp } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import { User } from "../../../../redux/userManagementSlice";
import { getQuestionnaires } from "../../../../api/qstnr";
import { Question } from "../../../../redux/qstnrQuestion";
import { setSelectedProject } from "../../../../redux/projectViewSlice";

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
  const [devices, setDevices] = useState<device[]>(projectDevices);
  const [filteredCategory, setFilteredCategory] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deviceRefName, setDeviceRefName] = useState("");
  const [deviceType, setdeviceType] = useState("");
  const [primaryAEStakeholder, setPrimaryAEStakeholder] = useState<User[]>([]);
  const [department, setDepartment] = useState("");
  const [ipAddress, setIpAddress] = useState("");
  const [questionnaires, setQuestionnaires] = useState<Question[]>([]);
  const [questionnaire, setQuestionnaire] = useState<Question>();

  const loginUser = useSelector((state: RootState) => state.login.user);

  const axiosInstance = useAxios();
  const dispatch = useAppDispatch();
  const addNewDevice = async (newDevice: { device: device[]; __v: number }) => {
    try {
      if (selectedProject?._id && newDevice) {
        const response = await addDevice(
          axiosInstance,
          selectedProject._id,
          newDevice
        );
        console.log("Device added successfully", newDevice);
        const updatedProjects = await dispatch(
          fetchProjectById({ axiosInstance, userId: loginUser?.id as string, role: loginUser?.roles as string[], page: currentPage, limit:5})
        ).unwrap();
        const updatedProject = Array.isArray(updatedProjects)
          ? updatedProjects.find(
              (project: Project) => project._id === selectedProject._id
            )
          : (updatedProjects as unknown as Project)?._id === selectedProject._id
          ? updatedProjects
          : null;
        if (updatedProject) {
          dispatch(setSelectedProject(updatedProject));
          setDevices(updatedProject.device);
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

  const [filteredDevices, setFilteredDevices] = useState<device[]>(devices);

  useEffect(() => {
    const updatedFilteredDevices = filteredCategory
      ? devices.filter((d) => d.deviceType === filteredCategory)
      : devices;
    setFilteredDevices(updatedFilteredDevices);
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
  }, []);

  useEffect(() => {
    if (projectDevices && projectDevices.length > 0) {
      setDevices(projectDevices);
    }
  }, [projectDevices]);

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
      setQuestionnaires(response || []);
    } catch (error) {
      console.error("Failed to fetch questionnaires", error);
    }
  };

  const questionnaireOptions = questionnaires.map((q: Question) => ({
    label: q.title,
    value: q.id,
  }));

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
  };
};
