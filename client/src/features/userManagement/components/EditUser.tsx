import { useState, useEffect } from "react";
import { Dialog, DialogContent, Typography, IconButton } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import { editUser } from "../../../redux/userManagementSlice";
import { closeEditUserModal } from "../../../redux/EditUserSlice";
import TextInput from "../../../common/ui/TextInput";
import { getAllRoles } from "../../../api/user";
import useAxios from "../../../api/useAxios";

const EditUser = () => {
  const dispatch = useDispatch();
  const open = useSelector(
    (state: RootState) => state.editUser.isEditUserModalOpen
  );
  const editingUser = useSelector(
    (state: RootState) => state.userManagement.editingUser
  );
  const [dropdownRoles, setDropdownRoles] = useState<string[]>([]);
  // console.log("This is the state of EditingUser in the EditUser form", editingUser);
  const axiosInstance = useAxios();

  const [formData, setFormData] = useState({
    id: 0,
    name: "",
    email: "",
    roles: [""],
    status: "",
    countryCode: 1,
    mobileNumber: Number(0),
    __v: 0,
  });

  useEffect(() => {
    if (editingUser) {
      setFormData({
        id: editingUser.id,
        name: editingUser.name,
        email: editingUser.email,
        roles: editingUser.roles,
        status: editingUser.status,
        countryCode: editingUser.countryCode,
        mobileNumber: editingUser.mobileNumber,
        __v: editingUser.__v,
      });
      // redux save
    }
  }, [editingUser]);

  const handleUpdateUser = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.roles.length ||
      !formData.status
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    dispatch(editUser(formData));
    dispatch(closeEditUserModal());
  };
  useEffect(() => {
    const fetchRoles = async () => {
      try {
        const data = await getAllRoles(axiosInstance);
        const dropdownRolesData = data.data.values
          .filter((item: { value: string }) => item.value !== "SuperAdmin")
          .map((item: { value: string }) => item.value);

        setDropdownRoles(dropdownRolesData);
      } catch (error) {
        console.error("Error fetching roles:", error);
      }
    };

    fetchRoles();
  }, []);
  return (
    <Dialog
      open={open}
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
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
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
            options={dropdownRoles}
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
