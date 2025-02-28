import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import styles from "./SalesScoping.module.css";
import {
  setAddEditMode,
  selectAddEditMode,
  selectAllQuestionnaires,
  toggleSelection,
  toggleDefaultStatus,
} from "../../../../redux/salesScopingSlice";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import InsertCommentIcon from "@mui/icons-material/InsertComment";
import EnhancedTable from "../../../../common/ui/EnhancedTable";
import Pagination from "../../../../common/ui/Pagination";
import { Tooltip, IconButton, Switch, Snackbar, Alert } from "@mui/material";
import { useSalesScoping } from "./useSalesScoping";
import { styled } from "@mui/material/styles";
import SSCreateNew from "./SSCreateNew";

const IOSSwitch = styled(Switch)(({ theme }) => ({
  marginLeft: 2,
  width: 42,
  height: 26,
  padding: 0,
  "& .MuiSwitch-switchBase": {
    padding: 0,
    margin: 1,
    transitionDuration: "300ms",
    "&.Mui-checked": {
      transform: "translateX(16px)",
      color: "#fff",
      "& + .MuiSwitch-track": {
        backgroundColor: "#65C466",
        opacity: 1,
      },
    },
  },
  "& .MuiSwitch-thumb": {
    width: 18,
    height: 18,
    margin: "3px",
  },
  "& .MuiSwitch-track": {
    borderRadius: 13,
    backgroundColor: "#E9E9EA",
    opacity: 1,
  },
}));

const SalesScopingAddEdit: React.FC = () => {
  const dispatch = useDispatch();
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const questionnaireData = useSelector(selectAllQuestionnaires);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">("success"); // NEW

  const handleRowSelect = (selectedIds: string[]) => {
    const addedRows = selectedIds.filter((id) => !selectedRows.includes(id));
    const removedRows = selectedRows.filter((id) => !selectedIds.includes(id));

    if (addedRows.length > 0) {
      setSnackbarMessage("Questionnaire Added");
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

  const columns = [
    { key: "name", header: "Name (Scoping Questionnaire)" },
    { key: "datePublished", header: "Date Published" },
    { key: "lastUpdated", header: "Last Updated" },
    { key: "createdBy", header: "Created By" },
    {
      key: "actions",
      header: "Actions",
      render: (_:any, row:any) => (
        <>
          <Tooltip title="Play">
            <IconButton size="small">
              <PlayArrowIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Comment">
            <IconButton size="small">
              <InsertCommentIcon />
            </IconButton>
          </Tooltip>
          <Tooltip title="Default">
            <IconButton
              size="small"
              sx={{
                bgcolor: "#EAFFF3",
                borderRadius: "25px",
                paddingY: "6px",
                color: "#207D48",
                marginLeft: "12px",
              }}
            >
              Default{" "}
              <IOSSwitch
                checked={row.default}
                onChange={() => dispatch(toggleDefaultStatus(row.id))}
              />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  const activeTab = useSelector(selectAddEditMode);
  const handleTabClick = (tab: string) => {
    dispatch(setAddEditMode(tab));
  };

  const { paginatedAllData, currentPageAll, totalPagesAll, totalItemsAll, setCurrentPageAll } =
    useSalesScoping(5);

  return (
    <>
      {/* Tabs */}
      <div className={styles.tabContainer}>
        <button
          className={`${styles.tab} ${activeTab === "ADD_EXISTING" ? styles.activeTab : ""}`}
          onClick={() => handleTabClick("ADD_EXISTING")}
        >
          Add Existing
        </button>
        <button
          className={`${styles.tab} ${activeTab === "CREATE_NEW" ? styles.activeTab : ""}`}
          onClick={() => handleTabClick("CREATE_NEW")}
        >
          Create New
        </button>
      </div>

      {/* -----------------Add Existing Table-------------------------- */}

      {activeTab === "ADD_EXISTING" ?       
      <div>        
      <div style={{ marginTop: "1rem" }}>
        <EnhancedTable
          columns={columns}
          data={questionnaireData}
          showCheckbox={true}
          selectedRows={questionnaireData.filter((q) => q.selected).map((q) => q.id)}
          onRowSelect={handleRowSelect}
          idField="id"
        />
        <Pagination
          currentPage={currentPageAll}
          totalPages={totalPagesAll}
          pageSize={5}
          totalItems={totalItemsAll}
          onPageChange={setCurrentPageAll}
        />
      </div>

      <Snackbar open={openSnackbar} autoHideDuration={1500} onClose={() => setOpenSnackbar(false)} sx={{ml:'50px'}}>
        <Alert onClose={() => setOpenSnackbar(false)} severity={snackbarSeverity} sx={{
      width: "100%",
      backgroundColor: snackbarSeverity === "success" ? "#65c466" : "#DB1F42", 
      "& .MuiAlert-icon": {
      color:"white", 
    },
      color: "#fff", 
    }}
    >
          {snackbarMessage}
        </Alert>
      </Snackbar> 
      </div>
      : 
      <SSCreateNew />
    }
    </>
  );
};

export default SalesScopingAddEdit;
