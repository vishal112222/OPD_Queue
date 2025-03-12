import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../../redux/store';
import { editProject, setEditingProject } from '../../../redux/projectManagementSlice';
import { closeEditProjectModal } from '../../../redux/EditProjectSlice';
import { Dialog, DialogContent, IconButton, TextField, Typography } from '@mui/material';
import SelectDropdown from '../../../common/ui/SelectDropdown';
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from '../../../common/ui/PrimaryButton';

const EditProject = () => {
    const dispatch = useDispatch();
    const open = useSelector((state: RootState) => state.editProject.isEditProjectModalOpen);
    const editingProject = useSelector((state: RootState) => state.projectManagement.editingProject);

    const [formData, setFormData] = useState({
        id: 0,
        projectName: "",
        projectClient: "",
        projectManager: "",
        projectStatus: "",
        projectPriority: "",
        projectCreatedAt: "",
        projectDueDate: "",
        projectDescription: "",
    });

    useEffect(() => {
        if (editingProject) {
            setFormData({
                ...editingProject,
                projectDescription: editingProject.projectDescription ?? "", // Ensure `description` is always a string
            });
        }
    }, [editingProject]);

    const handleUpdateProject = () => {
        if (
            !formData.projectName ||
            !formData.projectClient ||
            !formData.projectManager ||
            !formData.projectStatus ||
            // !formData.projectDueDate ||
            !formData.projectPriority
        ) {
            alert("Please fill in all required fields.");
            return;
        }

        dispatch(editProject(formData));
        dispatch(closeEditProjectModal());
    }

    return (
        <Dialog open={open} fullWidth maxWidth="md" sx={{ "& .MuiDialog-paper": { borderRadius: "20px", }, }}>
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
                    value={formData.projectName}
                    onChange={(e) =>
                        setFormData({ ...formData, projectName: e.target.value })
                    }
                />
                <Typography variant="subtitle1" gutterBottom>
                    2. Client Name <span style={{ color: "red" }}>*</span>
                </Typography>
                <TextField
                    fullWidth
                    placeholder="Client Name"
                    margin="dense"
                    value={formData.projectClient}
                    onChange={(e) => setFormData({ ...formData, projectClient: e.target.value })}
                />
                <Typography variant="subtitle1" gutterBottom>
                    3. Project Manager  <span style={{ color: "red" }}>*</span>
                </Typography>
                <TextField
                    fullWidth
                    placeholder="Write Name Here..."
                    margin="dense"
                    value={formData.projectManager}
                    onChange={(e) => setFormData({ ...formData, projectManager: e.target.value })}
                    sx={{ borderRadius: "8px" }}
                />
                <Typography sx={{ marginTop: 2, mb: 2 }}>
                    4. Select from each{" "} 
                </Typography>
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px" }}>
                    <SelectDropdown
                        options={["Active", "Inactive"]}
                        title="Status"
                        value={formData.projectStatus}
                        onChange={(e) => setFormData({ ...formData, projectStatus: e.target.value })}
                    />

                    <SelectDropdown
                        // label="Phase"
                        options={["High", "Medium", "Low"]}
                        title="Priority"
                        value={formData.projectPriority}
                        onChange={(e) => setFormData({ ...formData, projectPriority: e.target.value })}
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
                    onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })
                    }
                />
                <PrimaryButton onClick={handleUpdateProject}>Update</PrimaryButton>
            </DialogContent>
        </Dialog>
    )
}

export default EditProject
