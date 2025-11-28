import React, { useState, useEffect } from "react";
import EnhancedTable from "../../../../common/ui/EnhancedTable";
import { Tooltip, IconButton, Typography } from "@mui/material";
import { useSalesScoping } from "./useSalesScoping";
import SalesScopingAddEdit from "./SalesScopingAddEdit";
import {
  setViewMode,
  selectViewMode,
  setAddEditMode,
} from "../../../../redux/salesScopingSlice";
import { useDispatch, useSelector } from "react-redux";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { scopingQSTRNR } from "../../../../redux/projectManagementSlice";
import useAxios from "../../../../api/useAxios";
import { getUserById } from "../../../../api/user";
import { useScopeDocument } from "../Scoping/hooks/useScopeDocuments";
import { ArrowRight, ChevronsUpDown, Play, Trash2 } from "lucide-react";
import styles from "./SalesScopingView.module.css";
import { setIsDetailsOpen } from "../../../../redux/projectViewSlice";
import { RootState, useAppSelector } from "../../../../redux/store";
import SortMenu from "../../../../common/ui/SortMenu";
import { useNavigate } from "react-router-dom";
import { addQstnrId } from "../../../../redux/defineQstnrSlice";
import { updateProject } from "../../../../api/project";
import QstnrActionModal from "../../../QuestionnaireAdmin/QstnrAdmin/components/QstnrActionModal";

const SalesScopingView: React.FC = () => {
  // ⭐ ADDED: Sort menu states
  const [sortAnchorEl, setSortAnchorEl] = useState<HTMLElement | null>(null);
  const [sortOption, setSortOption] = useState<string>("");
  const isSortMenuOpen = Boolean(sortAnchorEl);
  const navigate = useNavigate();

  //   this is sorting end

  const { handleSend } = useSalesScoping(5);
  const [selectedRows, setSelectedRows] = useState<string[]>([]);
  const [userMap, setUserMap] = useState<Record<string, string>>({});
  const viewMode = useSelector(selectViewMode);
  const dispatch = useDispatch();
  const axiosInstance = useAxios();
   const [modalOpen, setModalOpen] = useState(false);
    const [actionType, setActionType] = useState<"delete" | "duplicate">(
      "delete"
    );
    const [selectedQstnrId, setSelectedQstnrId] = useState<string | null>(null);

  const { scopingDataArray, refetchScopingData } = useScopeDocument();
  const isDetailsVisible = useAppSelector(
    (state: RootState) => state.projectView.isDetailsOpen
  );

  const handleSortIconClick = (event: React.MouseEvent<HTMLElement>) => {
    setSortAnchorEl(event.currentTarget); // opens SortMenu
  };

  const handleSortSelect = async (value: string) => {
    setSortOption(value);
    setSortAnchorEl(null);
    await refetchScopingData(value); // Fetch sorted data
  };

  const openModal = (type: "delete" | "duplicate", id: string) => {
    setSelectedQstnrId(id);
    setActionType(type);
    setModalOpen(true);
  };
  const project = useSelector((state: RootState) => state.projectView.selectedProject);

const handleDelete = async (idToDelete: string) => {
  if (!project?._id) return;

  try {
    const existingIds = scopingDataArray
      .map(item => item.id)
      .filter((id): id is string => typeof id === "string");

    const updatedIds = existingIds.filter(id => id !== idToDelete);

    const payload = {
      scopingQSTRNR: updatedIds,
      __v: project.__v ?? 1
    };

    console.log("FINAL DELETE PAYLOAD:", payload);

    await updateProject(axiosInstance, project._id, payload);
    await refetchScopingData();

  } catch (error) {
    console.error("Failed to delete questionnaire:", error);
  }
};


const confirmAction = async () => {
  try {
    if (selectedQstnrId && actionType === "delete") {
      await handleDelete(selectedQstnrId);
    }

    setModalOpen(false);

  } catch (error) {
    console.error(`Error performing ${actionType} action:`, error);
  }
};


  // Fetch user names for createdBy
  useEffect(() => {
    const fetchUsers = async () => {
      const data = scopingDataArray || [];
      const uniqueUserIds = Array.from(new Set(data.map((q) => q.createdBy)));

      const userPromises = uniqueUserIds.map(async (id) => {
        try {
          const user = await getUserById(axiosInstance, id);
          return { id, name: user || "Unknown" };
        } catch {
          return { id, name: "Unknown" };
        }
      });

      const users = await Promise.all(userPromises);
      const map: Record<string, string> = {};
      users.forEach(({ id, name }) => {
        if (id !== undefined) {
          map[id] = name;
        }
      });
      setUserMap(map);
    };

    fetchUsers();
  }, [scopingDataArray, axiosInstance]);

  const columns = [
    {
      key: "title",
      header: (
        <div
          className={styles.columnHeaderWithSort}
          onClick={handleSortIconClick}
        >
          <span>Scoping Questionnaire Name</span>
          <ChevronsUpDown size={18} className={styles.sortIcon} />
        </div>
      ),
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
        row.createDtTime?.split("T")[0] ?? "",
    },
    {
      key: "lastUpdated",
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
        row.createDtTime?.split("T")[0] ?? "",
    },
    {
      key: "createdBy",
      header: "Created By",
      render: (_: number, row: scopingQSTRNR) =>
        row.createdBy ? userMap[row.createdBy] || "Loading..." : "Unknown",
    },
    {
      key: "actions",
      header: "Action",
      render: (_: unknown, row: { id: string }) => (
        <>
          <Tooltip title="Delete" className={styles.actionbtn}>
            <IconButton size="small" >
              <Trash2
              onClick={() => {
              openModal("delete", row.id);
            }}
                size={18}
                strokeWidth={1.5}
                color="black"
                style={{ cursor: "pointer", marginRight: 8 }}
              />
            </IconButton>
          </Tooltip>
          <Tooltip title="Preview">
            <IconButton size="small">
              <Play
                onClick={(e) => {
                  e.stopPropagation();
                  dispatch(addQstnrId(row.id));
                  setTimeout(() => {
                    navigate(`/landing/qstn-preview?questionnaireId=${row.id}`);
                  }, 100);
                }}
                size={18}
                strokeWidth={1.5}
                color="black"
                style={{ cursor: "pointer", marginRight: 8 }}
              />
            </IconButton>
          </Tooltip>
        </>
      ),
    },
  ];

  return (
    <div className={styles.container}>
      {viewMode === "VIEW" && (
        <div>
          <Typography sx={{ marginBottom: "1rem" }}>Questionnaire</Typography>
          <EnhancedTable
            columns={columns}
            data={scopingDataArray || []}
            showCheckbox={false}
            selectedRows={selectedRows}
            onRowSelect={setSelectedRows}
            idField="id"
          />

          {/* ⭐ ADDED: Sort menu */}
          <SortMenu
            anchorEl={sortAnchorEl}
            open={isSortMenuOpen}
            onClose={() => setSortAnchorEl(null)}
            sortOption={sortOption}
            onSelect={handleSortSelect}
          />
            <QstnrActionModal
                  open={modalOpen}
                  onClose={() => setModalOpen(false)}
                  onConfirm={confirmAction}
                  actionType={actionType}
                />

          {/* Add existing link */}
          <div className={styles.bottomBar}>
            <div
              className={styles.addExisting}
              onClick={() => {
                dispatch(setViewMode("ADD_EDIT"));
                dispatch(setAddEditMode("ADD_EXISTING"));
                dispatch(setIsDetailsOpen(!isDetailsVisible));
              }}
            >
              + Add existing questionnaire
            </div>
          </div>

          {/* Send button at bottom */}
          <div className={styles.sendWrapper}>
            <PrimaryButton onClick={handleSend}>
              <div className={styles.arrownext}>
                Send <ArrowRight className={styles.arrow} />
              </div>
            </PrimaryButton>
          </div>
        </div>
      )}

      {viewMode === "ADD_EDIT" && (
        <div>
          <SalesScopingAddEdit />
        </div>
      )}
    </div>
  );
};

export default SalesScopingView;
