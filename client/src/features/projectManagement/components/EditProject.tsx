import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { closeEditProjectModal } from "../../../redux/EditProjectSlice";
import {
  Dialog,
  DialogContent,
  IconButton,
  TextField,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import useProjectManagement from "../useProjectManagement";

const EditProject = () => {
  const dispatch = useDispatch();
  const open = useSelector(
    (state: RootState) => state.editProject.isEditProjectModalOpen
  );
  const { formData, handleUpdateProject, setFormData } = useProjectManagement();

  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="md"
      sx={{ "& .MuiDialog-paper": { borderRadius: "20px" } }}
    >
      <IconButton
        aria-label="close"
        onClick={() => dispatch(closeEditProjectModal())}
        sx={{ position: "absolute", right: 8, top: 8 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers sx={{ padding: 5 }}>
        <Typography variant="subtitle1" gutterBottom>
          1. Project Name: <span style={{ color: "red" }}>*</span>
        </Typography>
        <TextField
          fullWidth
          placeholder="Project Name"
          margin="dense"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <Typography variant="subtitle1" gutterBottom>
          2. Client Name <span style={{ color: "red" }}>*</span>
        </Typography>
        <TextField
          fullWidth
          placeholder="Client Name"
          margin="dense"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <Typography variant="subtitle1" gutterBottom>
          3. Project Manager <span style={{ color: "red" }}>*</span>
        </Typography>
        <TextField
          fullWidth
          placeholder="Write Name Here..."
          margin="dense"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
          sx={{ borderRadius: "8px" }}
        />
        <Typography sx={{ marginTop: 2, mb: 2 }}>
          4. Select from each{" "}
        </Typography>
        <div
          style={{
            display: "flex",
            gap: "10px",
            flexWrap: "wrap",
            marginTop: "20px",
          }}
        >
          <SelectDropdown
            options={["Active", "Inactive"]}
            title="Status"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <SelectDropdown
            // label="Phase"
            options={["High", "Medium", "Low"]}
            title="Priority"
            value={formData.projectPriority}
            onChange={(e) =>
              setFormData({ ...formData, projectPriority: e.target.value })
            }
            sx={{ borderRadius: "8px" }}
          />
        </div>

        <Typography variant="subtitle1" gutterBottom sx={{ marginTop: 2 }}>
          5. Project Description <span style={{ color: "red" }}>*</span>
        </Typography>
        <TextField
          fullWidth
          placeholder="Description"
          multiline
          rows={3}
          margin="dense"
          value={formData.projectDescription}
          onChange={(e) =>
            setFormData({ ...formData, projectDescription: e.target.value })
          }
        />
        <PrimaryButton onClick={handleUpdateProject}>Update</PrimaryButton>
      </DialogContent>
    </Dialog>
  );
};

export default EditProject;
