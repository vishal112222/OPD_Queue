import { useState, useMemo } from "react";
import { useSelector } from "react-redux";
import {
  selectAllQuestionnaires,
  selectSelectedQuestionnaires,
} from "../../../../redux/salesScopingSlice";
import { RootState, useAppDispatch } from "../../../../redux/store";
import useAxios from "../../../../api/useAxios";
import {
  setProjectId,
  updateProjectAsync,
} from "../../../../redux/createNewProjectSlice";
import { addUsers } from "../../../../api/user";

export const useSalesScoping = (pageSize: number) => {
  const dispatch = useAppDispatch();
  const axiosInstance = useAxios();
  const allQuestionnaires = useSelector(selectAllQuestionnaires);
  const selectedQuestionnaires = useSelector(selectSelectedQuestionnaires);
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const memoizedAllData = useMemo(
    () => allQuestionnaires || [],
    [allQuestionnaires]
  );
  const memoizedSelectedData = useMemo(
    () => selectedQuestionnaires || [],
    [selectedQuestionnaires]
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

  const ProjectData = selectedProject
    ? {
        __v: selectedProject.__v,
        currentAuditStage: "scoping",
      }
    : null;

  const handleSend = async () => {
    dispatch(setProjectId(selectedProject?._id || ""));
    if (ProjectData) {
      await dispatch(
        updateProjectAsync({ updatedProjectData: ProjectData, axiosInstance })
      );
      if (
        selectedProject?.auditEntity &&
        selectedProject?.auditEntity?.pocEmail &&
        selectedProject?.auditEntity?.pocName &&
        selectedProject?.auditEntity?.pocPhoneNumber
      ) {
        const createPocUserdata = {
          email: selectedProject?.auditEntity?.pocEmail,
          username: selectedProject?.auditEntity?.pocEmail,
          name: selectedProject?.auditEntity?.pocName,
          countryCode: 91,
          mobileNumber: Number(selectedProject?.auditEntity?.pocPhoneNumber),
          password: "Test@123",
          roles: ["AEPoC"],
          __v: 0,
        };
        await addUsers(axiosInstance, createPocUserdata);
      } else {
        console.error("Invalid project data");
      }
      console.log("This is the Projectdata", ProjectData);
    } else {
      console.error("ProjectData is null and cannot be dispatched.");
    }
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
  };
};
