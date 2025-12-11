import React, { useEffect } from "react";
import {  Tooltip } from "@mui/material";
import EnhancedTable from "../../common/ui/EnhancedTable";
import Pagination from "../../common/ui/Pagination";
import {
  fetchProjectById,
  Project,
} from "../../redux/projectManagementSlice";
import { setSelectedProject } from "../../redux/projectViewSlice";
import { setSelectedPhase } from "../../redux/phaseSlice";
import { ChevronsUpDown } from "lucide-react";
import styles from "./styles/PLHeader.module.css";
import { usePLView } from "./hooks/usePLView";
import PrimaryButton from "../../common/ui/PrimaryButton";
import useQSAProject from "./hooks/useQSAProject";
const PLListView: React.FC = () => {

  const columns = [
    {
      key: "projectName",
      header: (
        <div className={styles.sorticonHeader}>
          <span>Project Name</span>{" "}
          <ChevronsUpDown
            size={16}
            className={styles.sorticon}
            onClick={() => handleSort("projectName")}
          />
        </div>
      ),
    },
    {
      key: "company",
      header: "Company",
      render: (_: number, row: Project) => <p>{row.clientInfo?.clientName}</p>,
    },
    {
      key: "assignedDate",
      header: (
        <div className={styles.sorticonHeader}>
          <span>Assigned Date</span>{" "}
          <ChevronsUpDown
            size={16}
            className={styles.sorticon}
            onClick={() => handleSort("createDtTime")}
          />
        </div>
      ),
      render: (_: number, row: Project) => (
        <p>
          {row.createDtTime
            ? new Date(row.createDtTime).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })
            : ""}
        </p>
      ),
    },
    { key: "status", header: "Status" },

    {
      key: "createdByName",
      header: (
        <div className={styles.sorticonHeader}>
          <span>PMO</span>{" "}
          <ChevronsUpDown
            size={16}
            className={styles.sorticon}
            onClick={() => handleSort("createdByName")}
          />
        </div>
      ),
      render: (_: number, row: Project) => (
        <Tooltip title={row.createdByEmail}>
          <p>{row.createdByName}</p>
        </Tooltip>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Project) => (
    <PrimaryButton
     onClick={() => {
        dispatch(setSelectedProject(row));
        dispatch(setSelectedPhase(row.currentAuditStage || ""));
        navigate("/landing/ProjectView");
      }}
    children={row?.currentAuditStage === "preScoping" ? "Start" : "Resume"}
    />
  
  ),
    },
  ];

  const {
    projects,
    projectStatus,
    loginUser,
    ongoingProjects,
    search,
    sortBy,
    sortOrder,
    handleSort,
  } = usePLView(5);
  const { totalPages, totalCount, currentPage,dispatch ,selectedRows, setSelectedRows,axiosInstance,handlePageChange,navigate} = useQSAProject();

  useEffect(() => {
    dispatch(
      fetchProjectById({
        axiosInstance,
        userId: loginUser?.id as string,
        role: loginUser?.roles as string[],
        page: currentPage as number,
        limit: 5,
        ongoingProjects,
        projectStatus,
        search,
        sort: { [sortBy as string]: sortOrder },
        
      })
    );
  }, [
    dispatch,
    axiosInstance,
    currentPage,
    loginUser?.id,
    loginUser?.roles,
    ongoingProjects,
    projectStatus,
    search,
    sortBy,
    sortOrder,
  ]);



  return (
    <div className={styles.Tablecontainer}>
      <EnhancedTable
        columns={columns}
        data={projects}
        showCheckbox={false}
        selectedRows={selectedRows}
        onRowSelect={setSelectedRows}
        idField="id"
       
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={5}
        totalItems={totalCount}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default PLListView;
