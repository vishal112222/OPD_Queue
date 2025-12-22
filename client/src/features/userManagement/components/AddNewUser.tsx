import { useEffect } from "react";
import { Dialog, DialogContent, Typography, IconButton } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "./AddNewUser.module.css";
import useUserManagement from "../useUserManagement";
import useAxios from "../../../api/useAxios";
import { Plus } from "lucide-react";
import CommonTextField from "../../../common/ui/CommonTextField";

const AddNewUser = () => {
  const axiosInstance = useAxios();

  const {
    open,
    name,
    setEmail,
    email,
    setName,
    roles,
    setRole,
    mobileNumber,
    setMobileNumber,
    handleCreateUser,
    handleAddNewUserClose,
    fetchRoles,
    roleError,
    setRoleError,
    emailError,
    setEmailError,
    phoneError,
    setPhoneError,
    emailErrorMessage,
    setEmailErrorMessage,
    createUserRoles,
  } = useUserManagement();

  useEffect(() => {
    fetchRoles(axiosInstance);
  }, []);

  const isFormValid =
    name.trim() !== "" &&
    email.trim() !== "" &&
    mobileNumber.trim() !== "" &&
    roles.length > 0 &&
    !emailError &&
    !phoneError &&
    !roleError;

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
          <Typography
            className={styles.AddNewUserText}
          >
            Add new user 
          </Typography>

           <IconButton
            aria-label="close"
            onClick={handleAddNewUserClose}
          >
            <CloseIcon className={styles.close}/>
          </IconButton>

          </div>
          <div className={styles.cardContentuser}>
          <Typography className={styles.margin}>
            User name <span className={styles.starcolor}>*</span> 
          </Typography>
          <CommonTextField
            placeholder="Enter name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <div className={styles.inputEmailAndPhoneContainer}>
            <div className={styles.Conatactcon}>
              <Typography  className={styles.margin}>
                User email <span className={styles.starcolor}>*</span>
              </Typography>
              <CommonTextField
                placeholder="Enter email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(false);
                  setEmailErrorMessage("");
                }}
              />
              {emailError && (
                <Typography variant="body2" className={styles.emailErrorText}>
                  {emailErrorMessage ||
                    "Please enter a valid business email address."}
                </Typography>
              )}
            </div>
            <div className={styles.Conatactcon}>
              <Typography  className={styles.margin}>
                Contact <span  className={styles.starcolor}>*</span>
              </Typography>
              <CommonTextField
                placeholder="Enter Contact"
                value={mobileNumber}
                onChange={(e) => {
                  let val = e.target.value.replace(/\D/g, ""); // allow only digits

                  if (val.length > 10) {
                    val = val.slice(0, 10); // limit to 10 digits
                  }

                  setMobileNumber(val);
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
            <Typography className={styles.margin}>
              Select user's role
            </Typography>
            <SelectDropdown
              sx={{ marginTop: 0.5 }}
              isMultiple={true}
              options={createUserRoles}
              title="Role"
              placeholder="Select"
              value={roles}
              onChange={(e) => {
                const selectedValues = Array.isArray(e.target.value)
                  ? e.target.value
                  : [e.target.value];

                setRole(selectedValues);
                if (selectedValues.length > 0) {
                  setRoleError(false);
                }
              }}
              className={styles.selectRoleDropdown}
            />
            {roleError && (
              <Typography variant="body2" className={styles.roleErrorText}>
                Please select at least one role.
              </Typography>
            )}
          </div>

          <PrimaryButton
            className={styles.modalCreateUserbutton}
            onClick={handleCreateUser}
            disabled={!isFormValid}
          >
            {" "}
            <div className={styles.plusAdd}>
              <Plus className={styles.plus} /> Add{" "}
            </div>
          </PrimaryButton>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewUser;
