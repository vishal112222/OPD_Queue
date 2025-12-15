import { ChevronLeft, Pen, Plus, Trash2, Users } from "lucide-react";
import style from "./AEInternalAssessor.module.css";
import { Button, IconButton, Typography } from "@mui/material";
import SearchBar from "../../../common/ui/SearchBar";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import AddNewAEIACard from "./AddNewAEIACard";
import useAEInternalAssessor from "../hooks/useAEInternalAssessor";
import EditAEIACard from "./EditAEIACard";
import DeleteAEIA from "./DeleteAEIA";
import CountCard from "./CountCard";

// ADD THIS INTERFACE DEFINITION
interface AEPoc {
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  mobileNumber: string;
}

const AEInternalAssessor = () => {
  const {
    localSearchValue,
    totalAssessors,
    totalDepartments,

    departmentOptions,
    aeInternal,
    showAEInternalAssesssorsModal,
    handleSearchChange,
    roleFilter,
    setRoleFilter,
    departmentFilter,
    setDepartmentFilter,
    roleOptions,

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
    clearAllFilters,
  } = useAEInternalAssessor();

  const columns = [
    {
      key: "name",
      header: "Full Name",
    },
    { key: "email", header: "Email" },
    {
      key: "role",
      header: "Role",
    },
    {
      key: "department",
      header: "Department",
    },
    {
      key: "action",
      header: "Action",
      render: (_: number, row: AEPoc) => {
        const isInactive = row.status === "Inactive";
        return (
          <>
            <IconButton
              onClick={() => {
                if (!isInactive) askDeleteConfirmation(row);
              }}
              disabled={isInactive}
              className={
                isInactive ? style.editIconInactive : style.editIconActive
              }
            >
              <Trash2 fontSize="small" />
            </IconButton>

            <IconButton
              onClick={() => {
                if (!isInactive) openEditAEInternalAssesssorsModal(row);
              }}
              disabled={isInactive}
              className={
                isInactive ? style.editIconInactive : style.editIconActive
              }
            >
              <Pen fontSize="small" />
            </IconButton>
          </>
        );
      },
    },
  ];

  return (
    <>
      <div className={style.container}>
        <div className={style.header}  onClick={handleback}>
          <ChevronLeft />{" "}
          <div className={style.goback}>Go Back </div>
        </div>
        <div className={style.headerContainer}>
          <div className={style.headerBar}>
            <div className={style.userIcon}>
              <Users />
            </div>
            <div>
              <Typography variant="h3">AE Internal Assessors</Typography>
              <Typography>
                Manage stakeholders responsible for conducting Audit Assessment
              </Typography>
            </div>
          </div>
          <div>
            <PrimaryButton
              children={"Add AE Internal Assessor"}
              startIcon={<Plus size={16} />}
              onClick={openAEInternalAssesssorsModal}
            />
          </div>
        </div>

        <CountCard
          assessorsCount={totalAssessors}
          departmentCount={totalDepartments}
        />
        <Typography variant="h3">AE Internal Assessors</Typography>
        <div className={style.filterContainer}>
          <div className={style.search}>
            <SearchBar
              value={localSearchValue}
              onChange={handleSearchChange}
              placeholder="Search Assessor "
            />
          </div>
          <div className={style.filters}>
            <SelectDropdown
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              options={roleOptions}
              title="Role"
            />
            <SelectDropdown
              value={departmentFilter}
              onChange={(e) => setDepartmentFilter(e.target.value)}
              options={departmentOptions}
              title="Department"
            />
            <Button
              variant="outlined"
              onClick={clearAllFilters}
              className={style.clearButton}
            >
              X Clear All
            </Button>
          </div>
        </div>

        <EnhancedTable
          columns={columns}
          data={aeInternal || []}
          showCheckbox={false}
          idField="projectId"
        />
      </div>
      {showAEInternalAssesssorsModal && (
        <AddNewAEIACard
          open={showAEInternalAssesssorsModal}
          onClose={closeAEInternalAssesssorsModal}
        />
      )}

      {showEditAEInternalAssesssorsModal && (
        <EditAEIACard
          open={showEditAEInternalAssesssorsModal}
          onClose={closeEditAEInternalAssesssorsModal}
          assessor={selectedAssessor}
        />
      )}

      {showDeleteDialog && (
        <DeleteAEIA
          open={showDeleteDialog}
          onClose={closeDeleteDialog}
          assessorToDelete={assessorToDelete}
          handleDeleteAssessor={handleDeleteAssessor}
        />
      )}
    </>
  );
};

export default AEInternalAssessor;
