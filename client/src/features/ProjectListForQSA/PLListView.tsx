import React, { useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import CommentIcon from "@mui/icons-material/Comment";
import EnhancedTable from "../../common/ui/EnhancedTable";
import Pagination from "../../common/ui/Pagination";
import { usePLView } from "./hooks/usePLView";

const columns = [
  { key: "projectName", header: "Project Name" },
  { key: "company", header: "Company" },
  { key: "assignedDate", header: "Assigned Date" },
  { key: "priority", header: "Priority" },
  { key: "status", header: "Status" },
  { key: "pmo", header: "PMO" },
  {
    key: "actions",
    header: "Actions",
    render: () => (
      <Tooltip title="Comment">
        <IconButton size="small">
          <CommentIcon />
        </IconButton>
      </Tooltip>
    ),
  },
];

const PLListView: React.FC = () => {
  const { paginatedData, currentPage, totalPages, totalItems, setCurrentPage } = usePLView(10); // List view shows 10 items per page
  const [selectedRows, setSelectedRows] = useState<string[]>([]);

  return (
    <div style={{ marginTop: "2rem" }}>
      <EnhancedTable columns={columns} data={paginatedData} showCheckbox={true} selectedRows={selectedRows} onRowSelect={setSelectedRows} idField="id" />
      <Pagination currentPage={currentPage} totalPages={totalPages} pageSize={10} totalItems={totalItems} onPageChange={setCurrentPage} />
    </div>
  );
};

export default PLListView;
