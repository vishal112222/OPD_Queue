import { Typography } from "@mui/material";
import { Edit, PlayArrow, Add, Delete } from "@mui/icons-material";
import ToggleSwitch from "../../../../common/ui/ToggleSwitch";
import { EnhancedTable } from "../../../../common/ui/EnhancedTable";
import Pagination from "../../../../common/ui/Pagination";
import { useQstnrAdmin } from "../useQstnrAdmin";
import styles from "../QstnrAdmin.module.css";
// import { deleteQuestionnaire } from "../../../../api/qstnr";
const QstnrListView = () => {
  const {
    data,
    handleEdit,
    handlePageChange,
    currentPage,
    selectedRows,
    setSelectedRows,
  } = useQstnrAdmin();
  const rowsPerPage = 5;
  const totalPages = Math.ceil(data?.length / rowsPerPage);

  const currentPageData = data?.slice(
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
            onClick={(e) => {
              e.stopPropagation();
              console.log("Add clicked");
            }}
            style={{ cursor: "pointer", marginRight: 8 }}
          />
          <Delete
            color="error"
            onClick={(e) => {
              e.stopPropagation();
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
        totalItems={data?.length}
        onPageChange={handlePageChange}
      />
    </div>
  );
};

export default QstnrListView;
