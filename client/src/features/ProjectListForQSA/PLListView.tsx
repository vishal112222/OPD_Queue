import React, { useEffect, useState } from "react";
import { IconButton, Tooltip } from "@mui/material";
import CommentIcon from "@mui/icons-material/Comment";
import EnhancedTable from "../../common/ui/EnhancedTable";
import Pagination from "../../common/ui/Pagination";
import { usePLView } from "./hooks/usePLView";
import useAxios from "../../api/useAxios";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../redux/store";
import { fetchProjectById } from "../../redux/projectManagementSlice";
import { setSelectedProject } from "../../redux/projectViewSlice";

const PLListView: React.FC = () => {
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
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const { currentPage, totalPages, totalItems, setCurrentPage } = usePLView(10);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const loginUser = useSelector((state: RootState) => state.login.user);
  const projects = useSelector(
    (state: RootState) => state.projectManagement.projects
  );
  console.log("projects:", projects);
  useEffect(() => {
    dispatch(
      fetchProjectById({ axiosInstance, userId: loginUser?.id as string,  role: loginUser?.roles as string[]})
    );
  }, [dispatch]);

  return (
    <div style={{ marginTop: "2rem" }}>
      <EnhancedTable
        columns={columns}
        data={projects}
        showCheckbox={true}
        selectedRows={selectedRows}
        onRowSelect={setSelectedRows}
        idField="id"
        getRowLink={(row) => {
          dispatch(setSelectedProject(row));
          return "/landing/ProjectView";
        }}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={10}
        totalItems={totalItems}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default PLListView;
