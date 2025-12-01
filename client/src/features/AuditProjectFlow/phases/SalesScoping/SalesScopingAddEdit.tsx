import styles from "./SalesScoping.module.css";
import EnhancedTable from "../../../../common/ui/EnhancedTable";
import { Typography } from "@mui/material";
import SSCreateNew from "./SSCreateNew";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { Check, ChevronsUpDown } from "lucide-react";
import SortMenu from "../../../../common/ui/SortMenu";
import FeedbackSnackbar from "../../../../common/ui/FeedbackSnackbar";
import { useSalesScopingAddEdit } from "./useSalesScopingAddEdit";
import { scopingQSTRNR } from "../../../../redux/projectManagementSlice";

// const IOSSwitch = styled(Switch)(() => ({
//   marginLeft: 2,
//   width: 34,
//   height: 20,
//   padding: 0,
//   "& .MuiSwitch-switchBase": {
//     padding: 0,
//     margin: -0.5,
//     transitionDuration: "300ms",
//     "&.Mui-checked": {
//       transform: "translateX(16px)",
//     marginY:0.5,
//     marginLeft:-2,
//       color: "#fff",
//       "& + .MuiSwitch-track": {
//         backgroundColor: "#65C466",
//         opacity: 1,
//       },
//     },
//   },
//   "& .MuiSwitch-thumb": {
//     width: 14,
//     height: 14,
//     margin: "3px",
//   },
//   "& .MuiSwitch-track": {
//     borderRadius: 13,
//     backgroundColor: "#E9E9EA",
//     opacity: 1,
//   },
// }));

const SalesScopingAddEdit: React.FC = () => {

  const {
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
    setSortAnchorEl
  } = useSalesScopingAddEdit()
 
  const columns = [
    {
      key: "name",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Scoping Questionnaire Name</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
      render: (_: number, row: scopingQSTRNR) => {
        const isChecked = selectedRows.includes(row.id || "");

        return (
          <div className={styles.rowSelectWrap}>
            {/* Custom checkbox */}
            <div
              className={`${styles.customCheckbox} ${
                isChecked ? styles.checked : ""
              }`}
              onClick={() => {
                const newSelected = isChecked
                  ? selectedRows.filter((id) => id !== row.id)
                  : [...selectedRows, row.id || ""];

                handleRowSelect(newSelected);
              }}
            >
              {isChecked && <Check className={styles.checkIcon} />}
            </div>

            {/* The questionnaire name */}
            <span>{row.title}</span>
          </div>
        );
      },
    },

    {
      key: "createDtTime",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Date Published</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
      render: (_: number, row: scopingQSTRNR) =>
        row.createDtTime?.split("T")[0],
    },
    {
      key: "updateDtTime",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Last Updated</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
      render: (_: number, row: scopingQSTRNR) =>
        row.updateDtTime?.split("T")[0],
    },
    {
      key: "createdBy",
      header: "Created By",
      render: (_: number, row: scopingQSTRNR) =>
        row.createdBy
          ? userMap[row.createdBy] || "Loading..."
          : row.createdByName,
    },
  ];

  return (
    <>
      {/* -----------------Add Existing Table-------------------------- */}
      {activeTab === "ADD_EXISTING" ? (
        <div>
          <Typography sx={{ fontWeight: "600" }}>
            Add More Questionnaire
          </Typography>

          <div style={{ marginTop: "1rem" }}>
            <EnhancedTable
              columns={columns}
              data={allQstnr}
              showCheckbox={false}
              selectedRows={selectedRows}
              onRowSelect={handleRowSelect}
              idField="id"
            />
            <SortMenu
              anchorEl={sortAnchorEl}
              open={isSortMenuOpen}
              onClose={() => setSortAnchorEl(null)}
              sortOption={sortOption}
              onSelect={handleSortSelect}
            />
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "4rem",
            }}
          >
            <PrimaryButton
              children={"Save Changes"}
              onClick={handleSaveChanges}
              
            />
          </div>
          <FeedbackSnackbar
            open={openSnackbar}
            message={snackbarMessage}
            severity={snackbarSeverity}
            onClose={() => setOpenSnackbar(false)}
          />
        </div>
      ) : (
        <SSCreateNew />
      )}
    </>
  );
};

export default SalesScopingAddEdit;
