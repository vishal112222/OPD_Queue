import  { useState, useEffect } from "react";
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
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { editUser } from "../../../redux/userManagementSlice";
import { closeEditUserModal } from "../../../redux/EditUserSlice";

const EditUser = () => {
  const dispatch = useDispatch();
  const open = useSelector(
    (state: RootState) => state.editUser.isEditUserModalOpen
  );
  const editingUser = useSelector(
    (state: RootState) => state.userManagement.editingUser
  );
  console.log("This is the state of EditingUser in the EditUser form", editingUser);

  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    email: "",
    role: "",
    status: "",
    countryCode: 1,
    mobileNumber: 7894561230,
  });

  useEffect(() => {
    if (editingUser) {
      setFormData({
        id: editingUser.id,
        name: editingUser.name,
        email: editingUser.email,
        role: editingUser.role,
        status: editingUser.status,
        countryCode: editingUser.countryCode,
        mobileNumber: editingUser.mobileNumber,
      });
    }
  }, [editingUser]);

  const handleUpdateUser = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.role ||
      !formData.status
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    dispatch(editUser(formData));
    dispatch(closeEditUserModal());
  };

  return (
    <Dialog open={open} fullWidth maxWidth="md">
      <IconButton
        aria-label="close"
        onClick={() => dispatch(closeEditUserModal())}
        sx={{ position: "absolute", right: 8, top: 8 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers sx={{ padding: 5 }}>
        <Typography variant="subtitle1" gutterBottom>
          Edit User
        </Typography>
        <TextField
          fullWidth
          placeholder="Full Name"
          margin="dense"
          value={formData.name}
          onChange={(e) =>
            setFormData({ ...formData, name: e.target.value })
          }
        />
        <TextField
          fullWidth
          placeholder="Email"
          margin="dense"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
        />
        <SelectDropdown
          options={["Admin", "User", "Manager"]}
          title="Role"
          value={formData.role}
          onChange={(e) => setFormData({ ...formData, role: e.target.value })}
        />
        <SelectDropdown
          options={["Active", "Inactive"]}
          title="Status"
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value })}
        />
        {/* <TextField
          fullWidth
          placeholder="Description"
          multiline
          rows={3}
          margin="dense"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        /> */}
        <PrimaryButton onClick={handleUpdateUser}>Update</PrimaryButton>
      </DialogContent>
    </Dialog>
  );
};

export default EditUser;
