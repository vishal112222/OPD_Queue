import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import {
  selectActiveTab,
  selectSearchTerm,
  selectIsModalOpen,
  selectDevices,
  selectDevicesLoading,
  selectDevicesError,
  selectCurrentPage,
  selectRowsPerPage,
  selectTotalPages,
  selectTotalCount,
  selectFilteredCategory,
  fetchDevicesAsync,
  addDeviceAsync,
  deleteDeviceAsync,
  setCurrentPage,
  setRowsPerPage,
  setFilteredCategory,
  setSearchTerm,
  setModalOpen,
  clearError,
  setActiveTab,
} from "../../../../redux/deviceIdentificationSlice";
import {
  device,
  scopingQSTRNR,
} from "../../../../redux/projectManagementSlice";
import {
  RootState,
  useAppDispatch,
  useAppSelector,
} from "../../../../redux/store";
import {
  deviceLookUp,
  fetchDeviceFilterLookups,
  sendAssessmentTaskEmails,
} from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import {
  fetchAssessmentQuestionaire,
  getQstnrQuestions,
  getQuestionnaires,
} from "../../../../api/qstnr";
import { showSnackbar } from "../../../../redux/phaseSlice";

export interface DeviceOption {
  label: string;
  value: string;
}

export const useDeviceIdentification = () => {
  const dispatch = useAppDispatch();

  // Redux selectors
  const activeTab = useSelector(selectActiveTab);
  const searchTerm = useSelector(selectSearchTerm);
  const isModalOpen = useSelector(selectIsModalOpen);
  const devices = useSelector(selectDevices);
  const loading = useSelector(selectDevicesLoading);
  const error = useSelector(selectDevicesError);
  const currentPage = useSelector(selectCurrentPage);
  const rowsPerPage = useSelector(selectRowsPerPage);
  const totalPages = useSelector(selectTotalPages);
  const totalCount = useSelector(selectTotalCount);
  const filteredCategory = useSelector(selectFilteredCategory);

  const [selectedQuestionnaire, setSelectedQuestionnaire] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedReference, setSelectedReference] = useState("");
  const [selectedAssessor, setSelectedAssessor] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  // Reset page to 1 when filters change
  useEffect(() => {
    dispatch(setCurrentPage(1));
  }, [
    selectedQuestionnaire,
    selectedCategory,
    selectedReference,
    selectedAssessor,
    selectedDate,
    searchTerm,
    filteredCategory,
    dispatch,
  ]);

  const [assessmentOptions, setAssessmentOptions] = useState<DeviceOption[]>(
    []
  );
  const [referenceOptions, setReferenceOptions] = useState<DeviceOption[]>([]);
  const [dateOptions, setDateOptions] = useState<DeviceOption[]>([]);

  const projectDevices = useSelector(
    (state: RootState) => state.projectView.selectedProject?.device ?? []
  );
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const { sort } = useAppSelector(
    (state: RootState) => state.deviceIdentification
  );
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deviceRefName, setDeviceRefName] = useState("");
  const [deviceType, setdeviceType] = useState("");
  const [primaryAEStakeholder, setPrimaryAEStakeholder] = useState<string[]>(
    []
  );
  const [primaryAEStakeholderName, setPrimaryAEStakeholderName] = useState<
    string[]
  >([]);
  const [department, setDepartment] = useState("");
  // const [ipAddress, setIpAddress] = useState("");

  const [scopingDataArray, setScopingDataArray] = useState<scopingQSTRNR[]>([]);

  const [questionnaire, setQuestionnaire] = useState<scopingQSTRNR>();
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error",
  });

  // Questionnaire modal state and logic
  const [openQstnModal, setOpenQstnModal] = useState(false);
  const [qstnList, setQstnList] = useState<
    { text: string; choices?: { value: string }[] }[]
  >([]);
  const [qstnLoading, setQstnLoading] = useState(false);
  const [qstnError, setQstnError] = useState<string | null>(null);
  const [qstnIndex, setQstnIndex] = useState(0);
  const [questionnaires, setQuestionnaires] = useState<scopingQSTRNR[]>([]);
  const axiosInstance = useAxios();

  const loadFilterLookups = useCallback(async () => {
    if (!selectedProject?._id) return;

    try {
      const res = await fetchDeviceFilterLookups(
        axiosInstance,
        selectedProject._id
      );

      setAssessmentOptions(
        res.assessmentNames.map((x: string) => ({ label: x, value: x }))
      );

      setReferenceOptions(
        res.deviceRefNames.map((x: string) => ({ label: x, value: x }))
      );

      setDateOptions(
        res.questionnaireDates.map((x: string) => ({ label: x, value: x }))
      );
    } catch (err) {
      console.error("Failed to load device filter lookups:", err);
    }
  }, [axiosInstance, selectedProject?._id]);

  const fetchQuestionnaires = useCallback(
    async (deviceType: string) => {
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
    },
    [axiosInstance]
  );

  const fetchDevices = useCallback(async (pageOverride?: number) => {
    if (!selectedProject?._id) return;
    const options = {
      page: pageOverride ?? currentPage,
      limit: rowsPerPage,
      search: searchTerm,
      deviceType: filteredCategory !== "All" ? filteredCategory : undefined,
      selectedQuestionnaire: selectedQuestionnaire,
      selectedCategory: selectedCategory,
      selectedReference: selectedReference,
      selectedAssessor: selectedAssessor,
      selectedDate: selectedDate,
      sort: sort ? JSON.stringify(sort) : undefined,
    };
    await dispatch(
      fetchDevicesAsync({
        projectId: selectedProject._id,
        options,
        axiosInstance,
      })
    );
  }, [
    selectedProject?._id,
    currentPage,
    rowsPerPage,
    searchTerm,
    filteredCategory,
    axiosInstance,
    selectedQuestionnaire,
    selectedCategory,
    selectedReference,
    selectedAssessor,
    selectedDate,
    dispatch,
    sort,
  ]);
  useEffect(() => {
    fetchDevices();
  }, [fetchDevices]);

  useEffect(() => {
    loadFilterLookups();
  }, [loadFilterLookups]);

  useEffect(() => {
    const fetchData = async () => {
      if (selectedProject?._id) {
        const data = await fetchAssessmentQuestionaire(axiosInstance);
        console.log("Scoping Data:", data);
        setScopingDataArray(data);
      }
    };

    fetchData();
  }, [selectedProject, axiosInstance]);

  const handleTabClick = (tabName: string) => {
    dispatch(setActiveTab(tabName));
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
    fetchDevices(page);
  };

  const addNewDevice = async (
    device: device
  ): Promise<{ success: boolean; errorMessage?: string }> => {
    try {
      if (selectedProject?._id) {
        device.projectId = selectedProject._id;
        // Ensure newest device surfaces to the top when sorted by creation time
        device.createDtTime = new Date().toISOString();
        const response = await dispatch(
          addDeviceAsync({
            device,
            projectId: selectedProject._id,
            axiosInstance,
          })
        );

        if (addDeviceAsync.fulfilled.match(response)) {
          dispatch(
            showSnackbar({
              message: response.payload.message,
              severity: "success",
            })
          );

          // After add → force refresh first page so new device shows at top
          dispatch(setCurrentPage(1));
          await fetchDevices(1);

          // Clear form state after successful add
          setDeviceRefName("");
          setdeviceType("");
          setQuestionnaire(undefined);
          setDepartment("");
          setPrimaryAEStakeholder([]);
          setPrimaryAEStakeholderName([]);

          return { success: true };
        } else {
          const rejected = response as { payload?: string };
          const errorMessage = rejected.payload ?? "Failed to add device";

          return { success: false, errorMessage };
        }
      }
    } catch (error: unknown) {
      console.error("Error occurred while adding device", error);

      let errorMessage = "Error occurred while adding device";

      if (error && typeof error === "object") {
        const maybeAxiosError = error as {
          response?: { data?: { message?: string } };
        };

        if (typeof maybeAxiosError.response?.data?.message === "string") {
          errorMessage = maybeAxiosError.response.data.message;
        } else if (error instanceof Error) {
          errorMessage = error.message;
        }
      } else if (error instanceof Error) {
        errorMessage = error.message;
      }

      return { success: false, errorMessage };
    }

    return { success: false, errorMessage: "Project not selected" };
  };

  const deleteDevice = (deviceRefName: string) => {
    console.log("Delete device:", deviceRefName);
  };

  const handleCategoryChange = (value: string) => {
    dispatch(setFilteredCategory(value));
  };

  const handleDeleteClick = (id: string) => {
    setDeleteId(id);
  };

  const confirmDelete = async () => {
    if (deleteId && selectedProject?._id) {
      try {
        const response = await dispatch(
          deleteDeviceAsync({
            projectId: selectedProject._id,
            deviceRefName: deleteId,
            axiosInstance,
          })
        );

        if (deleteDeviceAsync.fulfilled.match(response)) {
          setSnackbar({
            open: true,
            message: "Device deleted successfully.",
            severity: "success",
          });
        } else {
          setSnackbar({
            open: true,
            message: "Failed to delete device.",
            severity: "error",
          });
        }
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

  const resetFilters = () => {
    // Reset Redux filters
    dispatch(setSearchTerm(""));
    dispatch(setFilteredCategory("All"));
    dispatch(setCurrentPage(1));

    // Reset local state filters
    setSelectedQuestionnaire("");
    setSelectedCategory("");
    setSelectedReference("");
    setSelectedAssessor("");
    setSelectedDate("");
  };

  const fetchDeviceOptions = useCallback(async () => {
    try {
      const res = await deviceLookUp(axiosInstance);
      const lookupValues = res.data?.[0]?.values || [];
      const formatted = lookupValues.map((item: { name: string }) => ({
        label: item.name,
        value: item.name,
      }));
      setDeviceOptions(formatted);
    } catch (err) {
      console.error("Error loading device options", err);
    }
  }, [axiosInstance]);
  // 2) Use it in its effect
  useEffect(() => {
    fetchDeviceOptions();
  }, [fetchDeviceOptions]);

  const handleDeviceCategoryChange = (selected: string) => {
    fetchQuestionnaires(selected);
  };

  // Fetch questionnaires when deviceType changes
  useEffect(() => {
    if (deviceType) {
      fetchQuestionnaires(deviceType);
    }
  }, [deviceType, fetchQuestionnaires]);

  // Create questionnaire options from fetched questionnaires
  const questionnaireOptions = questionnaires
    .filter((q) => q.id && q.title)
    .map((q) => ({
      label: q.title ?? "Untitled questionnaire",
      value: q.id ?? "",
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

  const handleSendClick = async (sendType: "latest" | "all" = "all") => {
    try {
      const uniqueStakeholders: string[] = Array.isArray(devices)
        ? [
            ...new Set(
              devices
                .map((device) => device.primaryAEStakeholderId)
                .filter(
                  (id): id is string =>
                    typeof id === "string" && id.trim() !== ""
                )
            ),
          ]
        : [];

      if (selectedProject?._id && uniqueStakeholders.length > 0) {
        const response = await sendAssessmentTaskEmails(
          axiosInstance,
          selectedProject._id,
          sendType,
          uniqueStakeholders
        );

        if (response) {
          setSnackbar({
            open: true,
            message: response.message || "Emails sent successfully",
            severity: "success",
          });
        } else {
          setSnackbar({
            open: true,
            message: "Please fill out all fields",
            severity: "error",
          });
        }
      } else {
        setSnackbar({
          open: true,
          message: "No stakeholders found to send emails to",
          severity: "error",
        });
      }
    } catch (error) {
      console.error("Failed to send emails:", error);
      setSnackbar({
        open: true,
        message: "Failed to send emails",
        severity: "error",
      });
    }
  };
  const filteredQuestionnaireOptions =
    questionnaireOptions?.filter(
      (option): option is { label: string; value: string } =>
        option.label !== undefined && option.value !== undefined
    ) ?? [];
  const hasQuestionnaires = filteredQuestionnaireOptions.length > 0;
  const questionnaireDropdownOptions = hasQuestionnaires
    ? filteredQuestionnaireOptions
    : [{ label: "No questionnaire available", value: "" }];
  return {
    activeTab,
    searchTerm,
    isModalOpen,
    projectDevices,
    currentPage,
    setCurrentPage: (page: number) => dispatch(setCurrentPage(page)),
    rowsPerPage,
    setRowsPerPage: (rows: number) => dispatch(setRowsPerPage(rows)),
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
    primaryAEStakeholderName,
    setPrimaryAEStakeholderName,
    department,
    setDepartment,
    fetchDevices,
    // ipAddress,
    // setIpAddress,

    devices,
    loading,
    error,
    addNewDevice,
    deleteDevice,
    handleDeleteClick,
    confirmDelete,
    selectedProject,
    deviceOptions,
    setDeviceOptions,
    handleDeviceCategoryChange,
    questionnaireDropdownOptions,
    scopingDataArray,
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
    setSearchTerm: (term: string) => dispatch(setSearchTerm(term)),
    setModalOpen: (open: boolean) => dispatch(setModalOpen(open)),
    clearError: () => dispatch(clearError()),
    handleTabClick,
    handlePageChange,
    dispatch,
    selectedQuestionnaire,
    setSelectedQuestionnaire,
    selectedCategory,
    setSelectedCategory,
    selectedReference,
    setSelectedReference,
    selectedAssessor,
    setSelectedAssessor,
    selectedDate,
    setSelectedDate,
    assessmentOptions,
    referenceOptions,
    dateOptions,
    resetFilters,
    questionnaires,
    questionnaireOptions,
  };
};
