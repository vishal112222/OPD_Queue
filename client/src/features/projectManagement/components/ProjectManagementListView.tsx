import { useEffect } from "react";
import useProjectManagementTable from "../hooks/useProjectManagementTable";
import {
  deleteProject,
  fetchProjects,
  setCurrentPage,
  setEditingProject,
} from "../../../redux/projectManagementSlice";
import { IconButton } from "@mui/material";
import { AccountBalance, Delete, Edit } from "@mui/icons-material";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import Pagination from "../../../common/ui/Pagination";
import { closeDeleteModal } from "../../../redux/DeleteProjectModalSlice";
import DeleteProjectModal from "./DeleteProjectModal";
import styles from "../ProjectManagement.module.css";
import { Project } from "../../../redux/projectManagementSlice";
import {
  setFormType,
  setProjectId,
  setStep,
  updateFormField,
  updateSelectedClient,
} from "../../../redux/createNewProjectSlice";
import { NavLink } from "react-router-dom";

const ProjectManagementListView: React.FC = () => {
  const {
    currentPageData,
    totalPages,
    currentPage,
    rowsPerPage,
    projects,
    isDeleteModalOpen,
    selectedProjectId,
    handleDeleteProject,
    dispatch,
    axiosInstance,
  } = useProjectManagementTable();

  useEffect(() => {
    dispatch(fetchProjects(axiosInstance));
  }, []);

  const columns = [
    {
      key: "projectName",
      header: "Name",
      render: (_: number, row: Project) => (
        <div className={styles.name}>
          <AccountBalance /> {row.projectName}
        </div>
      ),
    },
    { key: "currentAuditStage", header: "Project Stage" },
    {
      key: "QSA",
      header: "QSA",
      render: (_: number, row: Project) => (
        <div className={styles.name}>{row.QSAInfo?.name}</div>
      ),
    },
    {
      key: "qsaAssignedDate",
      header: "QSA Assigned date",
      render: (_: number, row: Project) => (
        <div className={styles.name}>
          {row.QSAInfo?.createDtTime
            ? row.QSAInfo?.createDtTime.split("T")[0]
            : ""}
        </div>
      ),
    },
    {
      key: "updateDtTime",
      header: "Last Updated",
      render: (_: number, row: Project) => (
        <div className={styles.name}>
          {row.updateDtTime ? row.updateDtTime.split("T")[0] : ""}
        </div>
      ),
    },
    {
      key: "status",
      header: "Status",
      render: (_: number, row: Project) => (
        <div
          className={
            row.status === "Inactive"
              ? styles.inactiveStatus
              : styles.activeStatus
          }
        >
          {row.status === "Inactive" ? "Inactive" : "Active"}
        </div>
      ),
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: number, row: Project) => (
        <>
          <IconButton
            onClick={() => {
              dispatch(setStep(0));
              dispatch(setFormType("edit"));
              dispatch(setEditingProject(row));
              dispatch(setProjectId(row._id || ""));
              dispatch(
                updateFormField({
                  field: "projectName",
                  value: row.projectName,
                })
              );
              dispatch(
                updateFormField({
                  field: "description",
                  value: row.description,
                })
              );

              // If `row.clientInfo` exists, update the client-related fields in the state
              if (row.clientInfo) {
                dispatch(
                  updateFormField({
                    field: "client",
                    value: row.clientInfo.clientId || "",
                  })
                );
                dispatch(
                  updateSelectedClient({
                    clientId: row.clientInfo.clientId || "",
                    clientName: row.clientInfo.clientName || "",
                    clientDBA: row.clientInfo?.businessName || "", 
                    clientEmailAddress: row.clientInfo?.pocEmailId || "", 
                    clientContactNumber: row.clientInfo?.pocContactNumber || "", 
                    clientPocName: row.clientInfo?.pocName || "", 
                    clientWebsiteLink: row.clientInfo?.websiteLink || "", 
                  })
                );
              }

              // Update the auditEntity if it exists in the row
              if (row.auditEntity) {
                dispatch(
                  updateFormField({
                    field: "auditEntity",
                    value: row.auditEntity,
                  })
                );
              }

              // If QSAInfo and QAInfo exist, update the corresponding fields
              if (row.QSAInfo) {
                dispatch(
                  updateFormField({ field: "QSA", value: row.QSAInfo.id || "" })
                );
              }

              if (row.QAInfo) {
                dispatch(
                  updateFormField({ field: "QA", value: row.QAInfo.id || "" })
                );
              }
            }}
          >
            <NavLink to={`/landing/createNewProject`}>
              <Edit className={styles.tableIcon} />
            </NavLink>
          </IconButton>
          <IconButton onClick={() => handleDeleteProject(row._id || "")}>
            <Delete className={styles.tableIcon} />
          </IconButton>
        </>
      ),
    },
  ];

  return (
    <div className={styles.listViewContainer}>
      <EnhancedTable
        columns={columns}
        data={currentPageData}
        showCheckbox={false}
        idField="projectId"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={projects.length}
        onPageChange={(page) => dispatch(setCurrentPage(page))}
      />

      <DeleteProjectModal
        open={isDeleteModalOpen}
        onClose={() => dispatch(closeDeleteModal())}
        projectId={selectedProjectId ?? ""}
        onDelete={() => {
          if (selectedProjectId) {
            dispatch(deleteProject(selectedProjectId));
            dispatch(closeDeleteModal());
          }
        }}
      />
    </div>
  );
};

export default ProjectManagementListView;
