import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "../../redux/store";
import {
  closeAddNewProjectModal,
  openAddNewProjectModal,
  addProject
} from "../../redux/AddNewProjectSlice";
import {
//   addProject,
  editProject,
  setViewMode,
} from "../../redux/projectManagementSlice";
import useAxios from "../../api/useAxios";
import { closeEditProjectModal } from "../../redux/EditProjectSlice";
 
 
const useProjectManagement = () => {
  const axiosInstance = useAxios();
  const dispatch = useAppDispatch();
  const viewMode = useSelector(
    (state: RootState) => state.projectManagement.viewMode
  );
  const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
  const editingProject = useSelector(
    (state: RootState) => state.projectManagement.editingProject
  );
  const [open, setOpen] = useState(false);
 
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [assignedUsers, setAssignedUsers] = useState<string[]>([]);
  const [status, setStatus] = useState("");
  const [createdBy, setCreatedBy] = useState("");
 
  const handleNewProject = () => {
    setOpen(true);
  };
 
  const handleClose = () => {
    setOpen(false);
  };
 
  const handleAddNewProjectClick = () => {
    dispatch(openAddNewProjectModal());
  };
 
  const handleAddNewProjectClose = () => {
    dispatch(closeAddNewProjectModal());
  };
  const handleViewChange = (
    event: React.MouseEvent<HTMLElement>,
    newViewMode: "list" | "grid" | null
  ) => {
    console.log(event);
    if (newViewMode) {
      dispatch(setViewMode(newViewMode));
    }
  };
 
  // refractor code
 
  const handleAssignedUsersChange = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const value = event.target.value;
    setAssignedUsers(typeof value === "string" ? value.split(",") : value);
  };
 
  const handleCreateProject = async () => {
    if (!name || !description || !startDate || !endDate || !status) {
      alert("Please fill in all required fields.");
      return;
    }
 
    const projectData = {
      name,
      description,
      qsa:"",
      projectStage:"",
      qsaAssignedDate: new Date(startDate).toISOString(),
      lastUpdated: new Date(endDate).toISOString(),
      tenantId: "",
      fileName: "",
      filePath: "",
      documentType: "",
      aePOC: "",
      status: "",
    };
 
    try {
      dispatch(addProject({ projectData, axiosInstance }));
      dispatch(closeAddNewProjectModal());
      handleAddNewProjectClose();
      setName("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setAssignedUsers([]);
      setStatus("");
      setCreatedBy("");
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Failed to create project. Please try again.");
    }
  };
 
  // DeleteProjectModal
  //   const handleDelete = (projectId:string,onClose) => {
  //     if (projectId !== null) {
  //       dispatch(deleteProject(projectId));
  //       onClose();
  //     }
  //   };
 
  //edit project
  const [formData, setFormData] = useState({
    projectId: 0,
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    assignedUsers: [],
    createdBy: "",
    status: "",
    projectPriority: "",
    projectCreatedAt: "",
    projectDueDate: "",
    projectDescription: "",
    projectStage: "",
    qsa: "",
    qsaAssignedDate: "",
    lastUpdated: "",
    aePOC: "",
  });
  useEffect(() => {
    if (editingProject) {
      // setFormData({
      //     ...editingProject,
      //     projectDescription: editingProject.projectDescription ?? "",
      // });
    }
  }, [editingProject]);
 
  const handleUpdateProject = () => {
    if (
      !formData.name ||
      !formData.description ||
      !formData.createdBy ||
      !formData.projectPriority ||
      !formData.projectDescription
    ) {
      alert("Please fill in all required fields.");
      return;
    }
 
    dispatch(editProject(formData));
    dispatch(closeEditProjectModal());
  };
 
  return {
    handleNewProject,
    handleClose,
    open,
    handleViewChange,
    viewMode,
    handleAddNewProjectClick,
    handleAddNewProjectClose,
    projects,
    handleAssignedUsersChange,
    name,
    setName,
    description,
    setDescription,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    assignedUsers,
    status,
    setStatus,
    createdBy,
    setCreatedBy,
    setAssignedUsers,
    handleCreateProject,
    formData,
    handleUpdateProject,
    setFormData,
  };
};
 
export default useProjectManagement;