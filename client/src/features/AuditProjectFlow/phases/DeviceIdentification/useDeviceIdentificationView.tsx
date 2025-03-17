import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    selectActiveTab,
    selectSearchTerm,
    selectIsModalOpen,
} from "../../../../redux/deviceIdentificationSlice";
import { deleteDevice, setFilteredCategory } from "../../../../redux/createDeviceSlice";

export const useDeviceIdentification = () => {
    const dispatch = useDispatch();
    const activeTab = useSelector(selectActiveTab);
    const searchTerm = useSelector(selectSearchTerm);
    const isModalOpen = useSelector(selectIsModalOpen);
    const devices = useSelector((state: any) => state.device.devices || []);

    const [currentPage, setCurrentPage] = useState(1);

    const [deleteId, setDeleteId] = useState<string | null>(null);

    const [referenceName, setReferenceName] = useState("");
    const [category, setCategory] = useState("");
    const [questionnaire, setQuestionnaire] = useState("");
    const [primaryStakeholder, setPrimaryStakeholder] = useState("");
    const [department, setDepartment] = useState("");
    const [ipAddress, setIpAddress] = useState("");

    const handleDeleteClick = (id: string) => {
        setDeleteId(id); 
    };

    const confirmDelete = () => {
        if (deleteId) {
            dispatch(deleteDevice(deleteId));
            setDeleteId(null); 
        }
    };

    const handleCategoryChange = (value: string) => {
        dispatch(setFilteredCategory(value));
    };
    const filteredDevices = devices.filter((device: any) =>
        device.referenceName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return {
        activeTab,
        searchTerm,
        isModalOpen,

        currentPage,
        setCurrentPage,
        handleDeleteClick
        , confirmDelete,
        filteredDevices,
        handleCategoryChange,
        deleteId,
        setDeleteId,
        referenceName,
        setReferenceName,
        category,
        setCategory,
        questionnaire,
        setQuestionnaire,
        primaryStakeholder,
        setPrimaryStakeholder,
        department,
        setDepartment,
        ipAddress,
        setIpAddress

    };
};


