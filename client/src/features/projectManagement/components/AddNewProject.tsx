import {
  Dialog,
  DialogContent,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "./AddNewProject.module.css";
import { useDispatch, useSelector } from "react-redux";
import { RootState, AppDispatch } from "../../../redux/store";
import { closeAddNewProjectModal } from "../../../redux/AddNewProjectSlice";
import { addProject } from "../../../redux/AddNewProjectSlice";
import useAxios from "../../../api/useAxios";
import useProjectManagement from "../useProjectManagement";

const AddNewProject = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const open = useSelector(
    (state: RootState) => state.addProjectmodal.isAddProjectModalOpen
  );
  const {
    handleAddNewProjectClose,
    handleAssignedUsersChange,
    name,
    setName,
    description,
    setDescription,
    startDate,
    setStartDate,
    endDate,
    setEndDate,
    assignedUsers,
    setAssignedUsers,
    status,
    setStatus,
    createdBy,
    setCreatedBy,
  } = useProjectManagement();

  const handleCreateProject = async () => {
    if (!name || !description || !startDate || !endDate || !status) {
      alert("Please fill in all required fields.");
      return;
    }
    const projectData = {
      projectId: 0,
    name: "",
    description: "",
    startDate: "",
    endDate: "",
    assignedUsers: [],
    createdBy: "",
    status: "",
    projectPriority: "",
    projectCreatedAt: "",
    projectDueDate: "",
    projectDescription: "",
    projectStage: "",
    qsa: "",
    qsaAssignedDate: "",
    lastUpdated: "",
    aePOC: "",
    };

    try {
      dispatch(addProject({ projectData, axiosInstance }));
      dispatch(closeAddNewProjectModal());
      handleAddNewProjectClose();
      setName("");
      setDescription("");
      setStartDate("");
      setEndDate("");
      setAssignedUsers([]);
      setStatus("");
      setCreatedBy("");
    } catch (error) {
      console.error("Error creating project:", error);
      alert("Failed to create project. Please try again.");
    }
  };

  return (
    <div className={styles.mainContainer}>
      <Dialog
        open={open}
        fullWidth
        maxWidth="md"
        className={styles.dialog}
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "20px",
          },
        }}
      >
        <IconButton
          aria-label="close"
          onClick={() => dispatch(closeAddNewProjectModal())}
          className={styles.closeButton}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers className={styles.dialogContent}>
          <Typography variant="subtitle2" gutterBottom>
            1. Project Name <span className={styles.required} >*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Name Here..."
            margin="dense"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={styles.textField}
          />

          <Typography variant="subtitle2" gutterBottom>
            2. Project Description <span className={styles.required} >*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Description Here..."
            multiline
            rows={2.5}
            margin="dense"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={styles.textField}
          />

          <Typography variant="subtitle2" gutterBottom>
            3. Start Date <span className={styles.required} >*</span>
          </Typography>
          <TextField
            fullWidth
            type="date"
            margin="dense"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={styles.textField}
          />

          <Typography variant="subtitle2" gutterBottom>
            4. End Date <span className={styles.required} >*</span>
          </Typography>
          <TextField
            fullWidth
            type="date"
            margin="dense"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className={styles.textField}
          />

          <Typography variant="subtitle2" gutterBottom>
            5. Created By <span className={styles.required} >*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Created by Here..."
            margin="dense"
            value={createdBy}
            onChange={(e) => setCreatedBy(e.target.value)}
            className={styles.textField}
          />

          <Typography variant="subtitle2" gutterBottom>
            6. Select <span className={styles.required} >*</span>
          </Typography>
          <SelectDropdown
            options={["Active", "Inactive"]}
            title="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={styles.selectDropdown}
            isMultiple={false}
          />
          <SelectDropdown
            isMultiple={true}
            options={["User A", "User B", "User C"]}
            title="Select Users"
            value={assignedUsers}
            onChange={handleAssignedUsersChange}
            className={styles.selectDropdown}
          />

          <PrimaryButton
            className={styles.modalCreateProjectbutton}
            onClick={handleCreateProject}
          >
            Create
          </PrimaryButton>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewProject;
