import { useNavigate } from "react-router-dom";
import { RootState, useAppSelector } from "../../../redux/store";
import { useCallback, useEffect, useState } from "react";
import useAxios from "../../../api/useAxios";
import { aeInternalAssessor } from "../../../redux/projectManagementSlice";
import { setSearchFilter } from "../../../redux/userManagementSlice";
import { useDispatch, useSelector } from "react-redux";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { deleteAEInternalAssessor } from "../../../api/project";

interface DropdownOption {
  label: string;
  value: string;
}


const useAEInternalAssessor = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const project = useAppSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const [aeInternal, setAEInternal] = useState<aeInternalAssessor[]>([]);
  const axiosInstance = useAxios();
  const [showAEInternalAssesssorsModal, setShowAEInternalAssesssorsModal] =
    useState(false);

  const [
    showEditAEInternalAssesssorsModal,
    setShowEditAEInternalAssesssorsModal,
  ] = useState(false);

  const [selectedAssessor, setSelectedAssessor] =
    useState<aeInternalAssessor | null>(null);

  const search = useSelector((state: RootState) => state.userManagement.search);
  const [localSearchValue, setLocalSearchValue] = useState(search);
  const [roleFilter, setRoleFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

const [roleOptions, setRoleOptions] = useState<DropdownOption[]>([]);
const [departmentOptions, setDepartmentOptions] = useState<DropdownOption[]>([]);

  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [assessorToDelete, setAssessorToDelete] =
    useState<aeInternalAssessor | null>(null);

  const handleDeleteAssessor = async () => {
    if (!project?._id || !assessorToDelete?.email) return;

    try {
      await deleteAEInternalAssessor(
        axiosInstance,
        project._id,
        assessorToDelete.email
      );

      setAEInternal((prev) =>
        prev.filter((a) => a.email !== assessorToDelete.email)
      );
    } catch (err) {
      console.error("Delete failed:", err);
    } finally {
      closeDeleteDialog();
    }
  };

  const askDeleteConfirmation = (assessor: aeInternalAssessor) => {
    setAssessorToDelete(assessor);
    setShowDeleteDialog(true);
  };

  const closeDeleteDialog = () => {
    setShowDeleteDialog(false);
    setAssessorToDelete(null);
  };

  const clearAllFilters = () => {
  setRoleFilter("");
  setDepartmentFilter("");
  setLocalSearchValue("");
  dispatch(setSearchFilter(""));
};


  useEffect(() => {
    if (!project?.aeInternalAssessors) return;

    let filtered = project.aeInternalAssessors;

    // 🔍 Search filter
    if (localSearchValue.trim() !== "") {
      const searchLower = localSearchValue.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.name?.toLowerCase().includes(searchLower) ||
          item.email?.toLowerCase().includes(searchLower)
      );
    }

    // 🎭 Role filter
    if (roleFilter !== "") {
      filtered = filtered.filter((item) => item.role === roleFilter);
    }

    // 🏢 Department filter
    if (departmentFilter !== "") {
      filtered = filtered.filter(
        (item) => item.department === departmentFilter
      );
    }

    setAEInternal(filtered);
  }, [project, localSearchValue, roleFilter, departmentFilter]);

  // Generate dynamic filter options from project data
  useEffect(() => {
    if (!project?.aeInternalAssessors) return;

    const roles = Array.from(
      new Set(project.aeInternalAssessors.map((a) => a.role).filter(Boolean))
    ).map((r) => ({ label: r, value: r }));

    const departments = Array.from(
      new Set(
        project.aeInternalAssessors.map((a) => a.department).filter(Boolean)
      )
    ).map((d) => ({ label: d, value: d }));

    setRoleOptions(roles);
    setDepartmentOptions(departments);
  }, [project]);


  const openAEInternalAssesssorsModal = () => {
    setShowAEInternalAssesssorsModal(true);
  };
  const closeAEInternalAssesssorsModal = () => {
    setShowAEInternalAssesssorsModal(false);
  };

  const openEditAEInternalAssesssorsModal = (row: aeInternalAssessor) => {
    setSelectedAssessor(row);
    setShowEditAEInternalAssesssorsModal(true);
  };

  const closeEditAEInternalAssesssorsModal = () => {
    setShowEditAEInternalAssesssorsModal(false);
    setSelectedAssessor(null);
  };

  const handleback = () => {
    navigate("/landing/aepoc-qstnr");
  };

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 1000),
    [dispatch]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };

  const totalAssessors = aeInternal.length;

  const totalDepartments = new Set(aeInternal.map((a) => a.department)).size;

  return {
    departmentOptions,
    aeInternal,
    axiosInstance,
    showAEInternalAssesssorsModal,
    handleSearchChange,
    roleFilter,
    setRoleFilter,
    departmentFilter,
    setDepartmentFilter,
    roleOptions,
    setRoleOptions,
    setDepartmentOptions,
    setAEInternal,
    localSearchValue,
    project,
    closeAEInternalAssesssorsModal,
    openAEInternalAssesssorsModal,
    handleback,
    selectedAssessor,
    showEditAEInternalAssesssorsModal,
    openEditAEInternalAssesssorsModal,
    closeEditAEInternalAssesssorsModal,

    showDeleteDialog,
    closeDeleteDialog,
    askDeleteConfirmation,
    assessorToDelete,
    handleDeleteAssessor,
    totalAssessors,
    totalDepartments,
    clearAllFilters,
  };
};

export default useAEInternalAssessor;
