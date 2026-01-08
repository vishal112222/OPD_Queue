import { useState, useMemo, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  selectAllQuestionnaires,
  selectSelectedQuestionnaires,
  selectViewMode,
} from "../../../../redux/salesScopingSlice";
import { RootState, useAppSelector } from "../../../../redux/store";
import useAxios from "../../../../api/useAxios";
import { scopingOnboardAEPOC, updateProject } from "../../../../api/project";
import { useNavigate } from "react-router-dom";
import { useScopeDocument } from "../Scoping/hooks/useScopeDocuments";
import { getUserById } from "../../../../api/user";
import { AlertColor } from "@mui/material";

export const useSalesScoping = (pageSize: number) => {
  const axiosInstance = useAxios();
  const allQuestionnaires = useSelector(selectAllQuestionnaires);
  const selectedQuestionnaires = useSelector(selectSelectedQuestionnaires);
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const selectedProjectScopingData = selectedProject?.scopingQSTRNRData || [];
  const memoizedAllData = useMemo(
    () => allQuestionnaires || [],
    [allQuestionnaires]
  );
  const memoizedSelectedData = useMemo(
    () => selectedQuestionnaires || [],
    [selectedQuestionnaires]
  );

  const [sortAnchorEl, setSortAnchorEl] = useState<HTMLElement | null>(null);
  const [sortOption, setSortOption] = useState<string>("");
  const isSortMenuOpen = Boolean(sortAnchorEl);
  const navigate = useNavigate();

  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [userMap, setUserMap] = useState<Record<string, string>>({});
  const viewMode = useSelector(selectViewMode);
  const dispatch = useDispatch();
  const [modalOpen, setModalOpen] = useState(false);
  const [actionType, setActionType] = useState<"delete" | "duplicate">(
    "delete"
  );
  const [selectedQstnrId, setSelectedQstnrId] = useState<string | null>(null);

  const { scopingDataArray, refetchScopingData } = useScopeDocument();
  const isDetailsVisible = useAppSelector(
    (state: RootState) => state.projectView.isDetailsOpen
  );

  const handleSortIconClick = (event: React.MouseEvent<HTMLElement>) => {
    setSortAnchorEl(event.currentTarget); // opens SortMenu
  };

  const handleSortSelect = async (value: string) => {
    setSortOption(value);
    setSortAnchorEl(null);
    await refetchScopingData(value); // Fetch sorted data
  };

  const openModal = (type: "delete" | "duplicate", id: string) => {
    setSelectedQstnrId(id);
    setActionType(type);
    setModalOpen(true);
  };
  const project = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const [currentPageAll, setCurrentPageAll] = useState(1);
  const [currentPageSelected, setCurrentPageSelected] = useState(1);
  const totalItemsAll = memoizedAllData.length;
  const totalPagesAll = Math.ceil(totalItemsAll / pageSize);

  const totalItemsSelected = memoizedSelectedData.length;
  const totalPagesSelected = Math.ceil(totalItemsSelected / pageSize);

  const paginatedAllData = useMemo(() => {
    const startIndex = (currentPageAll - 1) * pageSize;
    return memoizedAllData.slice(startIndex, startIndex + pageSize);
  }, [memoizedAllData, currentPageAll, pageSize]);

  const paginatedSelectedData = useMemo(() => {
    const startIndex = (currentPageSelected - 1) * pageSize;
    return memoizedSelectedData.slice(startIndex, startIndex + pageSize);
  }, [memoizedSelectedData, currentPageSelected, pageSize]);

  const handleSend = async () => {
    if (selectedProject?._id) {
      try {
        await scopingOnboardAEPOC(axiosInstance, selectedProject._id);

        showSnackbar("Questionnaire sent successfully", "success");
      } catch (error) {
        console.error("Failed to onboard AE POC:", error);
        showSnackbar("Failed to send questionnaire", "error");
      }
    } else {
      console.error("Missing project ID or AE POC details.");
      showSnackbar("Missing project information", "error");
    }
  };

  const handleDelete = async (idToDelete: string) => {
    if (!project?._id) return;

    try {
      const existingIds = scopingDataArray
        .map((item) => item.id)
        .filter((id): id is string => typeof id === "string");

      const updatedIds = existingIds.filter((id) => id !== idToDelete);

      const payload = {
        scopingQSTRNR: updatedIds,
        __v: project.__v ?? 1,
      };

      console.log("FINAL DELETE PAYLOAD:", payload);

      await updateProject(axiosInstance, project._id, payload);
      await refetchScopingData();
    } catch (error) {
      console.error("Failed to delete questionnaire:", error);
    }
  };

  const confirmAction = async () => {
    try {
      if (selectedQstnrId && actionType === "delete") {
        await handleDelete(selectedQstnrId);
      }

      setModalOpen(false);
    } catch (error) {
      console.error(`Error performing ${actionType} action:`, error);
    }
  };

  // Fetch user names for createdBy
  useEffect(() => {
    const fetchUsers = async () => {
      const data = scopingDataArray || [];
      const uniqueUserIds = Array.from(new Set(data.map((q) => q.createdBy)));

      const userPromises = uniqueUserIds.map(async (id) => {
        try {
          const user = await getUserById(axiosInstance, id);
          return { id, name: user || "Unknown" };
        } catch {
          return { id, name: "Unknown" };
        }
      });

      const users = await Promise.all(userPromises);
      const map: Record<string, string> = {};
      users.forEach(({ id, name }) => {
        if (id !== undefined) {
          map[id] = name;
        }
      });
      setUserMap(map);
    };

    fetchUsers();
  }, [scopingDataArray, axiosInstance]);

  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] =
    useState<AlertColor>("success");

  const showSnackbar = (message: string, severity: AlertColor = "success") => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  return {
    paginatedAllData,
    paginatedSelectedData,
    currentPageAll,
    currentPageSelected,
    totalPagesAll,
    totalPagesSelected,
    totalItemsAll,
    totalItemsSelected,
    setCurrentPageAll,
    setCurrentPageSelected,
    handleSend,
    navigate,
    isSortMenuOpen,
    sortOption,
    setSortOption,
    sortAnchorEl,
    setSortAnchorEl,
    modalOpen,
    actionType,
    selectedQstnrId,
    openModal,
    confirmAction,
    setModalOpen,
    userMap,
    handleSortIconClick,
    handleSortSelect,
    scopingDataArray,
    viewMode,
    isDetailsVisible,
    dispatch,
    selectedRows,
    setSelectedRows,
    snackbarOpen,
    snackbarMessage,
    snackbarSeverity,
    handleSnackbarClose,
    selectedProjectScopingData
  };
};
