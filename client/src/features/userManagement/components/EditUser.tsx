import { useEffect } from "react";
import { Dialog, DialogContent, Typography, IconButton } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { closeEditUserModal } from "../../../redux/EditUserSlice";
import TextInput from "../../../common/ui/TextInput";
import useUserManagement from "../useUserManagement";
const EditUser = () => {
  const {
    setEditUserID,
    formData,
    setFormData,
    dispatch,
    editingUser,
    dropDownRoles,
    editOpen,
    handleUpdateUser,
    setEmailError,
    emailError,
  } = useUserManagement();



  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name,
        email: editingUser.email,
        roles: editingUser.roles,
        status: editingUser.status,
        countryCode: editingUser.countryCode,
        mobileNumber: editingUser.mobileNumber,
        __v: editingUser.__v,
      });
      setEditUserID(editingUser.id);
    }
  }, [editingUser]);

 
  return (
    <Dialog
      open={editOpen}
      fullWidth
      maxWidth="md"
      sx={{ "& .MuiDialog-paper": { borderRadius: "20px" } }}
    >
      <IconButton
        aria-label="close"
        onClick={() => dispatch(closeEditUserModal())}
        sx={{ position: "absolute", right: 8, top: 8 }}
      >
        <CloseIcon />
      </IconButton>
      <DialogContent dividers sx={{ padding: 5 }}>
        <Typography variant="h3" sx={{ marginTop: 2, mb: 4 }}>
          Edit User
        </Typography>

        <Typography variant="h4" sx={{ marginTop: 2 }}>
          User name<span style={{ color: "red" }}>*</span>
        </Typography>
        <TextInput
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "20px",
            marginTop: "20px",
          }}
        >
          <div style={{ width: "50%" }}>
            <Typography variant="h4" sx={{ marginTop: 2 }}>
              User email<span style={{ color: "red" }}>*</span>
            </Typography>
            <TextInput
              value={formData.email}
              onChange={(e) =>{
                setFormData({ ...formData, email: e.target.value });
                setEmailError(false);
              }}
            />
            {emailError && (
              <Typography
               variant="body2"
               sx={{ color: "#DB1F42", marginTop: "4px" }}
              >
              Please enter a valid business email address.
              </Typography>
            )}
          </div>
          <div style={{ width: "50%" }}>
            <Typography variant="h4" sx={{ marginTop: 2 }}>
              Phone no.<span style={{ color: "red" }}>*</span>
            </Typography>
            <TextInput
              value={formData.mobileNumber}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  mobileNumber: Number(e.target.value),
                })
              }
            />
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: "20px",
            marginTop: "20px",
            marginBottom: "20px",
          }}
        >
          <SelectDropdown
            isMultiple={true}
            options={dropDownRoles}
            title="Role"
            value={formData.roles}
            onChange={(e) =>
              setFormData({ ...formData, roles: e.target.value })
            }
          />
          <SelectDropdown
            isMultiple={false}
            options={["Active", "Inactive"]}
            title="Status"
            value={formData.status}
            onChange={(e) =>
              setFormData({ ...formData, status: e.target.value })
            }
          />
        </div>

        <PrimaryButton onClick={handleUpdateUser}>Update</PrimaryButton>
      </DialogContent>
    </Dialog>
  );
};

export default EditUser;
