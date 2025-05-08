import { useEffect, useState } from "react";
import { Dialog, DialogContent, Typography, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
// import SelectDropdown from "../../../common/ui/SelectDropdown";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import TextInput from "../../../common/ui/TextInput";
import styles from "../styles/AddNewAEInternalAssesssors.module.css";
import { RootState, useAppSelector } from "../../../redux/store";
import { updateProject } from "../../../api/project";
import useAxios from "../../../api/useAxios";
import usePVHeader from "../hooks/useAuditProjectHeader";

interface AddNewAEInternalAssesssorsProps {
  open: boolean;
  onClose: () => void;
}

const AddNewAEInternalAssesssors = ({ open, onClose }: AddNewAEInternalAssesssorsProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [phoneError, setPhoneError] = useState(false);
  // const [device, setDevice] = useState("");
  // const [deviceOptions, setDeviceOptions] = useState<{ label: string; value: string; }[]>([]);
  const project = useAppSelector((state: RootState) => state.projectView.selectedProject) 
  const axiosInstance = useAxios();
  const {showSnackbarMessage} = usePVHeader();
  

  const handleAddStakeholder = async() => {
    const aeInternalAssesorData = [{
      name:fullName,
      email,
      role,
      department,
      mobileNumber
    }]
    const response = await updateProject(axiosInstance, project?._id || "", {aeInternalAssessors: aeInternalAssesorData, __v:0})
    console.log({
      fullName,
      email,
      role,
      department,
      mobileNumber
    });
    console.log("This is the message", response.data.message)
    onClose();
    showSnackbarMessage(String(response.data.message), "info")
  };

  

  useEffect(() => {
    // const formattedOptions = project?.device?.map(device => ({
    //   label: device.deviceRefName || "",
    //   value: device.deviceRefName || ""
    // })) || [];
    // setDeviceOptions(formattedOptions);
    // console.log("These are the project devices", deviceOptions);
    if (open) {
      setFullName("");
      setEmail("");
      setRole("");
      setDepartment("");
      setPhoneError(false);
      setMobileNumber("");
      // setDevice("");
    }
  }, [open]);

  return (
    <div>
      <Dialog
        open={open}
        fullWidth
        maxWidth="sm"
        sx={{ "& .MuiDialog-paper": { borderRadius: "8px" } }}
      >
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers sx={{ padding: 4 }} onKeyDown={(event)=> {if(event.key ==='Enter'){handleAddStakeholder()}}}>
          <Typography variant="h3" sx={{ marginBottom: 4, marginTop:4 }}>
            Add New AE Internal Assessor
          </Typography>
          
          <div className={styles.formRow}>
            <div className={styles.formField}>
              <Typography variant="h4" sx={{ marginBottom: 1 }}>
                Full Name
              </Typography>
              <TextInput
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            
            <div className={styles.formField}>
              <Typography variant="h4" sx={{ marginBottom: 1 }}>
                Email
              </Typography>
              <TextInput
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>
          
          <div className={styles.formRow}>
            <div className={styles.formField}>
              <Typography variant="h4" sx={{ marginBottom: 1 }}>
                Role
              </Typography>
              <TextInput
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>
            
            <div className={styles.formField}>
              <Typography variant="h4" sx={{ marginBottom: 1 }}>
                Department
              </Typography>
              <TextInput
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
              />
            </div>
          </div>
          
          <div className={styles.AEformRow}>
          <Typography variant="h4" sx={{ marginTop: 2 }}>
                Phone No.
              </Typography>
              <TextInput
                value={mobileNumber}
                onChange={(e) => {
                  setMobileNumber(e.target.value);
                  setPhoneError(false);
                }}
              />
              {phoneError && (
                <Typography variant="body2" className={styles.phoneErrorText}>
                  Please enter a valid 10-digit phone number.
                </Typography>
              )}
          </div>
          
          <div className={styles.buttonContainer}>
            <PrimaryButton
              className={styles.addButton}
              onClick={handleAddStakeholder}
              type="submit"
            >
              Add
            </PrimaryButton>
          </div>
        </DialogContent>
      </Dialog>

      
    </div>
  );
};

export default AddNewAEInternalAssesssors;