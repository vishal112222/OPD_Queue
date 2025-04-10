import { useState, useMemo, useEffect } from "react";
import { useSelector } from "react-redux";
import {
  selectActiveTab,
  selectSearchTerm,
  selectIsModalOpen,
} from "../../../../redux/deviceIdentificationSlice";
import { device } from "../../../../redux/projectManagementSlice";
import { RootState } from "../../../../redux/store";
import { addDevice, deviceLookUp } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import { User } from "../../../../redux/userManagementSlice";


interface DeviceOption{
    label:string;
    value:string;
}

export const useDeviceIdentification = () => {
  // Redux selectors
  const activeTab = useSelector(selectActiveTab);
  const searchTerm = useSelector(selectSearchTerm);
  const isModalOpen = useSelector(selectIsModalOpen);
  const projectDevices = useSelector(
    (state: RootState) => state.projectView.selectedProject?.device ?? []
  );
  const selectedProject = useSelector((state:RootState) => state.projectView.selectedProject);

  // Local state replacing slice
  const [devices, setDevices] = useState<device[]>(projectDevices);
  const [filteredCategory, setFilteredCategory] = useState<string>("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);

  // For handling deletion UI
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Form states
  const [deviceRefName, setDeviceRefName] = useState("");
  const [deviceType, setdeviceType] = useState("");
  const [questionnaire, setQuestionnaire] = useState("");
  const [primaryAEStakeholder, setPrimaryAEStakeholder] = useState<User[]>([]);
  const [department, setDepartment] = useState("");
  const [ipAddress, setIpAddress] = useState("");

  const axiosInstance = useAxios()
  // Local logic to replace slice reducers
  const addNewDevice = async (newDevice: { device: device[]; __v: number }) => {
    try {
      if (selectedProject?._id && newDevice) {
        const response = await addDevice(axiosInstance, selectedProject._id, newDevice);
        return response;
      }
    } catch (error) {
      console.error("Error occurred while adding device", error);
    }
  };

  const deleteDevice = (deviceRefName: string) => {
    setDevices((prev) => prev.filter((d) => d.deviceRefName !== deviceRefName));
  };

  // Filtered devices based on category
  const filteredDevices = useMemo(() => {
    return filteredCategory
      ? devices.filter((d) => d.deviceType === filteredCategory)
      : devices;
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
 const [deviceCategory, setDeviceCategory] = useState<string>("");
 

 const fetchDeviceOptions = async () => {
    try {
      const res = await deviceLookUp(axiosInstance);
      const lookupValues = res.data?.[0]?.values || [];

      const formattedOptions = lookupValues.map((item: { name: string }) => ({
        label: item.name,
        value: item.name,
      }));

      setDeviceOptions(formattedOptions);
      console.log("These are the devices", formattedOptions);
    } catch (err) {
      console.error("Error loading device options", err);
    }
  };

  useEffect(() => {
    fetchDeviceOptions();
  }, []);

    const handleDeviceCategoryChange = (value: string) => {
    setDeviceCategory(value);
  };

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
    deviceCategory

  };
};
