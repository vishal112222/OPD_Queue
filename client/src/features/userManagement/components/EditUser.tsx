import { useState, useEffect } from "react";
import { Dialog, DialogContent, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useDispatch, useSelector } from "react-redux";
import { RootState, useAppSelector } from "../../../redux/store";
import { closeEditUserModal } from "../../../redux/EditUserSlice";
import { updateUsers } from "../../../api/user";
import useAxios from "../../../api/useAxios";
import { validateEmail } from "../utils/validateEmail";
import { validatePhone } from "../utils/validatePhone";
import styles from "./EditUser.module.css";
import { fetchUsers, showSnackbar } from "../../../redux/userManagementSlice";
import { AppDispatch } from "../../../redux/store";
import CommonTextField from "../../../common/ui/CommonTextField";
import SelectDropdown from "../../../common/ui/SelectDropdown";

const EditUser = () => {
  const dispatch = useDispatch<AppDispatch>();
  const axiosInstance = useAxios();
  const open = useSelector(
    (state: RootState) => state.editUser.isEditUserModalOpen
  );
  const editingUser = useSelector(
    (state: RootState) => state.userManagement.editingUser
  );
  const [editUserID, setEditUserID] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    roles: [""],
    status: "",
    countryCode: 1,
    mobileNumber: "",
    __v: 0,
  });
  const [emailError, setEmailError] = useState(false);
  const [phoneError, setPhoneError] = useState(false);
  const { currentPage } = useAppSelector(
    (state: RootState) => state.userManagement
  );
  const { search, status, usersOnboarded, roles } = useSelector(
    (state: RootState) => state.userManagement
  );

  useEffect(() => {
    if (open && editingUser) {
      setFormData({
        name: editingUser.name,
        email: editingUser.email,
        roles: editingUser.roles,
        status: editingUser.status,
        countryCode: editingUser.countryCode,
        mobileNumber: editingUser.mobileNumber.toString(),
        __v: editingUser.__v,
      });
      setEditUserID(editingUser.id);
    }
    // RESET VALIDATION ERRORS WHEN MODAL OPENS
    setEmailError(false);
    setPhoneError(false);
  }, [open, editingUser]);
  const handleUpdateUser = async () => {
    setEmailError(false);
    setPhoneError(false);

    if (!formData.name?.trim()) {
      dispatch(
        showSnackbar({
          message: "Name is required",
          severity: "error",
        })
      );
      return;
    }

    if (!formData.email?.trim()) {
      dispatch(
        showSnackbar({
          message: "Email is required",
          severity: "error",
        })
      );
      return;
    }

    if (!formData.mobileNumber) {
      dispatch(
        showSnackbar({
          message: "Mobile number is required",
          severity: "error",
        })
      );
      return;
    }

    if (!validateEmail(formData.email)) {
      setEmailError(true);
      dispatch(
        showSnackbar({
          message: "Enter a valid email address",
          severity: "error",
        })
      );
      return;
    }

    if (!validatePhone(formData.mobileNumber.toString())) {
      setPhoneError(true);
      dispatch(
        showSnackbar({
          message: "Enter a valid mobile number",
          severity: "error",
        })
      );
      return;
    }

    const updatedUser = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      countryCode: formData.countryCode,
      mobileNumber: Number(formData.mobileNumber),
      __v: formData.__v,
    };

    try {
      await updateUsers(axiosInstance, updatedUser, editUserID);

      dispatch(
        showSnackbar({
          message: `User details for ${formData.name} updated successfully.`,
          severity: "success",
        })
      );

      dispatch(
        fetchUsers({
          axiosInstance,
          page: currentPage,
          limit: 5,
          filters: {
            search,
            status,
            usersOnboarded,
            roles: Array.isArray(roles) ? roles.join(",") : roles,
          },
        })
      );

      dispatch(closeEditUserModal());
    } catch (error) {
      dispatch(
        showSnackbar({
          message: "Failed to update user. Please try again.",
          severity: error instanceof Error ? "error" : "warning",
        })
      );
    }
  };

  return (
    <div className={styles.mainContainer}>
      <Dialog
        open={open}
        fullWidth
        maxWidth="md"
        className={styles.customDialog}
      >
        <DialogContent className={styles.cardContent}>
          <div className={styles.addclose}>
            <Typography className={styles.AddNewUserText}>Edit user</Typography>

            <IconButton
              aria-label="close"
              onClick={() => dispatch(closeEditUserModal())}
            >
              <CloseIcon className={styles.close} />
            </IconButton>
          </div>
          <div className={styles.cardContentuser}>
            <Typography className={styles.margin}>
              User name<span className={styles.starcolor}>*</span>
            </Typography>
            <CommonTextField
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            <div className={styles.inputEmailAndPhoneContainer}>
              <div className={styles.Conatactcon1}>
                <Typography className={styles.margin}>
                  User email<span className={styles.starcolor}>*</span>
                </Typography>
                <CommonTextField
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    setEmailError(false);
                  }}
                />
                {emailError && (
                  <Typography variant="body2" className={styles.emailErrorText}>
                    Please enter a valid business email address.
                  </Typography>
                )}
              </div>
              <div className={styles.Conatactcon}>
                <Typography className={styles.margin}>
                  Contact<span className={styles.starcolor}>*</span>
                </Typography>
                <CommonTextField
                  value={formData.mobileNumber}
                  onChange={(e) => {
                    let val = e.target.value.replace(/\D/g, ""); // allow only digits
                    if (val.length > 10) val = val.slice(0, 10); // limit 10 digits

                    setFormData({ ...formData, mobileNumber: val });
                    setPhoneError(false); // hide error while typing
                  }}
                />
                {phoneError && (
                  <Typography variant="body2" className={styles.phoneErrorText}>
                    Please enter a valid 10-digit phone number.
                  </Typography>
                )}
              </div>
            </div>

            <div className={styles.userRole}>
              <SelectDropdown
                sx={{ marginTop: 0.5 }}
                isMultiple={true}
                options={formData.roles}
                title="Role"
                value={formData.roles}
                disabled
                onChange={() => {}}
                className={styles.selectRoleDropdown}
              />

              <SelectDropdown
                sx={{ marginTop: 0.5 }}
                isMultiple={false}
                options={[formData.status]}
                title="Status"
                value={formData.status}
                disabled
                onChange={() => {}}
                className={styles.selectRoleDropdown}
              />
            </div>

            <PrimaryButton onClick={handleUpdateUser}>Update</PrimaryButton>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default EditUser;
