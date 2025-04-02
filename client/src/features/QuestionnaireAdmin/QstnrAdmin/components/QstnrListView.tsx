import { Typography } from "@mui/material";
import { Edit, PlayArrow, Add, Delete } from "@mui/icons-material";
import ToggleSwitch from "../../../../common/ui/ToggleSwitch";
import { EnhancedTable } from "../../../../common/ui/EnhancedTable";
import Pagination from "../../../../common/ui/Pagination";
import { useQstnrAdmin } from "../useQstnrAdmin";
import styles from "../QstnrAdmin.module.css";
const QstnrListView = () => {
  const {
    qstnrList,
    handleEdit,
    handlePageChange,
    currentPage,
    selectedRows,
    setSelectedRows,
    handleDelete,
    handleDuplicate
  } = useQstnrAdmin();
  const rowsPerPage = 5;
  const totalPages = Math.ceil(qstnrList?.length / rowsPerPage);

  const currentPageData = qstnrList?.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const columns = [
    {
      key: "title",
      header: "Name",
    },
    {
      key: "complianceType",
      header: "Compliance",
      render: (value: string) => (
        <Typography color="primary">{value}</Typography>
      ),
    },
    { key: "createdAt", header: "Date Published" },
    { key: "updatedAt", header: "Last Updated" },
    {
      key: "status",
      header: "Status",
      render: (value: string) => <ToggleSwitch checked={value === "active"} />,
    },
    { key: "__v", header: "Version" },
    {
      key: "actions",
      header: "Actions",
      render: (_: unknown, row: { _id: string }) => (
        <>
          <Edit
            onClick={(e) => {
              e.stopPropagation();
              handleEdit(row._id);
            }}
            style={{ cursor: "pointer", marginRight: 8 }}
          />
          <PlayArrow
            onClick={(e) => {
              e.stopPropagation();
              console.log("Play clicked");
            }}
            style={{ cursor: "pointer", marginRight: 8 }}
          />
          <Add
            onClick={() => {
              // e.stopPropagation();
              handleDuplicate(row._id);
              console.log("Add clicked");
            }}
            style={{ cursor: "pointer", marginRight: 8 }}
          />
          <Delete
            color="error"
            onClick={() => {
              // e.stopPropagation();
              handleDelete(row._id);
              // deleteQuestionnaire(row._id);
            }}
            style={{ cursor: "pointer" }}
          />
        </>
      ),
    },
  ];

  return (
    <div className={styles.qstnrListViewContainer}>
      <EnhancedTable
        columns={columns}
        data={currentPageData}
        showCheckbox
        selectedRows={selectedRows}
        onRowSelect={setSelectedRows}
        idField="id"
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={rowsPerPage}
        totalItems={qstnrList?.length}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default QstnrListView;
