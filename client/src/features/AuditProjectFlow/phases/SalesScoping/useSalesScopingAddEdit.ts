import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectAddEditMode,
  toggleSelection,
  setViewMode,
} from "../../../../redux/salesScopingSlice";

import {
  fetchProjectById,
  PaginatedProjectResponse,
  scopingQSTRNR,
} from "../../../../redux/projectManagementSlice";
import useAxios from "../../../../api/useAxios";
import {
  fetchSortQuestionnaires,
  getScopingQstnr,
} from "../../../../api/qstnr";
import store, { RootState, AppDispatch } from "../../../../redux/store";
import { updateProject } from "../../../../api/project";
import { setSelectedProject } from "../../../../redux/projectViewSlice";
import { getUserById } from "../../../../api/user";

export const useSalesScopingAddEdit = () => {
  const activeTab = useSelector(selectAddEditMode);

  const dispatch: AppDispatch = useDispatch();
  const axiosInstance = useAxios();

  const [allQstnr, setAllQstnr] = useState<scopingQSTRNR[]>([]);
  const [sortOption, setSortOption] = useState<string>("");
  const [sortAnchorEl, setSortAnchorEl] = useState<HTMLElement | null>(null);
  const isSortMenuOpen = Boolean(sortAnchorEl);

  const handleSortIconClick = (event: React.MouseEvent<HTMLElement>) => {
    setSortAnchorEl(event.currentTarget);
  };

  const handleSortSelect = async (value: string) => {
    setSortOption(value);
    setSortAnchorEl(null);

    // call the API with sort value
    const sorted = await fetchSortQuestionnaires(axiosInstance, value);
    setAllQstnr(sorted);
  };

  const loginUser = useSelector((state: RootState) => state.login.user);

  const [selectedRows, setSelectedRows] = useState<string[]>(
    allQstnr.filter((q) => q.id !== undefined).map((q) => q.id as string)
  );
  const [userMap, setUserMap] = useState<Record<string, string>>({});
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );
  const project = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const selectedQuestionnaireIds = project?.scopingQSTRNRData?.map((q) => q.id);

  const allQuestionnaires = allQstnr.map((q) => ({
    ...q,
    isSelected: selectedQuestionnaireIds?.includes(q.id),
  }));

  React.useEffect(() => {
    const initialSelected = allQuestionnaires
      .filter((q) => q.id !== undefined && q.isSelected)
      .map((q) => q.id as string);
    setSelectedRows(initialSelected);
  }, [allQstnr]);

  React.useEffect(() => {
    const fetchQuestionnairesAndUsers = async () => {
      const data = await getScopingQstnr(axiosInstance);
      setAllQstnr(data);

      // Get unique user IDs from the questionnaires
      const userIds = Array.from(
        new Set(data.map((q: scopingQSTRNR) => q.createdBy))
      ).filter((id): id is string => typeof id === "string");

      // Fetch users in parallel
      const userPromises = userIds.map(async (id: string) => {
        try {
          const user = await getUserById(axiosInstance, id);
          return { id, name: user || "Unknown" };
        } catch {
          return { id, name: "Unknown" };
        }
      });

      const users = await Promise.all(userPromises);

      // Build a userId -> name map
      const userMap: Record<string, string> = {};
      users.forEach(({ id, name }) => {
        userMap[String(id)] = name;
      });

      setUserMap(userMap);
    };

    fetchQuestionnairesAndUsers();
  }, [axiosInstance]);

  const handleRowSelect = (selectedIds: string[]) => {
    const addedRows = selectedIds.filter((id) => !selectedRows.includes(id));
    const removedRows = selectedRows.filter((id) => !selectedIds.includes(id));

    if (addedRows.length > 0) {
      setSnackbarMessage(`Questionnaire Added`);
      setSnackbarSeverity("success"); // Green color
    } else if (removedRows.length > 0) {
      setSnackbarMessage("Questionnaire Removed");
      setSnackbarSeverity("error"); // Red color
    }

    setOpenSnackbar(true);
    setSelectedRows(selectedIds);
    dispatch(toggleSelection(selectedIds));

    setTimeout(() => setOpenSnackbar(false), 1000); // Hide after 1 sec
  };

  const handleSaveChanges = async () => {
    if (!project?._id) return;
    try {
      await updateProject(axiosInstance, project._id, {
        scopingQSTRNR: selectedRows,
        __v: 1,
      });
      const updatedProjects: PaginatedProjectResponse = await dispatch(
        fetchProjectById({
          axiosInstance,
          userId: loginUser?.id || "",
          role: loginUser?.roles || [],
          page: 1,
          limit: 5,
        })
      ).unwrap();

      const updatedProject = updatedProjects.projects.find(
        (p) => p._id === project._id
      );

      if (updatedProject) {
        const updatedSelectedProject = {
          ...project,
          scopingQSTRNRData: updatedProject.scopingQSTRNRData,
        };
        dispatch(setSelectedProject(updatedSelectedProject));
      }
      setSnackbarMessage("Project updated successfully");
      setSnackbarSeverity("success");
      dispatch(setViewMode("VIEW"));
    } catch (error) {
      setSnackbarMessage("Failed to update project");
      setSnackbarSeverity("error");
      throw Error(error instanceof Error ? error.message : String(error));
    }
    console.log(
      "This is the updated Project",
      store.getState().projectView.selectedProject
    );
    setOpenSnackbar(true);
    setTimeout(() => setOpenSnackbar(false), 1500);
  };

  return {
    activeTab,
    allQstnr,
    selectedRows,
    sortOption,
    sortAnchorEl,
    isSortMenuOpen,
    handleRowSelect,
    handleSaveChanges,
    handleSortSelect,
    handleSortIconClick,
    userMap,
    openSnackbar,
    snackbarMessage,
    snackbarSeverity,
    setOpenSnackbar,
    setSortAnchorEl,
  };
};
