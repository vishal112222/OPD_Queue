import React, { useState } from "react";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import InsertCommentIcon from "@mui/icons-material/InsertComment";
import EnhancedTable from "../../../../common/ui/EnhancedTable";
import Pagination from "../../../../common/ui/Pagination";
import { Tooltip, IconButton } from "@mui/material";
import { useSalesScoping } from "./useSalesScoping";
import SalesScopingAddEdit from "./SalesScopingAddEdit";
import {
  setViewMode,
  selectViewMode,
  setAddEditMode,
} from "../../../../redux/salesScopingSlice";
import { useDispatch, useSelector } from "react-redux";
const columns = [
  { key: "name", header: "Name (Scoping Questionnaire)" },
  { key: "datePublished", header: "Date Published" },
  { key: "lastUpdated", header: "Last Updated" },
  { key: "createdBy", header: "Created By" },
  {
    key: "actions",
    header: "Actions",
    render: () => (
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
      </>
    ),
  },
];

const SalesScopingView: React.FC = () => {
  const {
    paginatedSelectedData,
    currentPageSelected,
    totalPagesSelected,
    totalItemsSelected,
    setCurrentPageSelected,
  } = useSalesScoping(5);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const viewMode = useSelector(selectViewMode);
  const dispatch = useDispatch();

  return (
    <div style={{ marginTop: "1rem" }}>
      {viewMode === "VIEW" && (
        <div>
          <EnhancedTable
            columns={columns}
            data={paginatedSelectedData}
            showCheckbox={false}
            selectedRows={selectedRows}
            onRowSelect={setSelectedRows}
            idField="id"
          />
          <Pagination
            currentPage={currentPageSelected}
            totalPages={totalPagesSelected}
            pageSize={5}
            totalItems={totalItemsSelected}
            onPageChange={setCurrentPageSelected}
          />
          <div
        style={{ color: "#DB1F42" }}
        onClick={() => (dispatch(setViewMode("ADD_EDIT")),
            dispatch(setAddEditMode("ADD_EXISTING")))}
      >
        + Add/Edit
      </div>
        </div>
      )}
      {viewMode === "ADD_EDIT" && (
        <>
        <div>
          <SalesScopingAddEdit />
        </div>
         <div
         style={{ color: "#DB1F42" }}
         onClick={() =>(
            dispatch(setViewMode("VIEW"))
        )}
         >
         ← Go Back
       </div>
        </>
      )}
      
    </div>
  );
};

export default SalesScopingView;
