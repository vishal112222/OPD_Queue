import {
  Dialog,
  DialogContent,
  TextField,
  Typography,
  IconButton,
} from "@mui/material";
import styles from "./AddNewClient.module.css";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "../../../redux/store";
import useClientManagement from "../useClientManagement";
import { closeAddNewClientModal } from "../../../redux/AddNewClientSlice";

const AddNewClient = () => {
  const dispatch = useAppDispatch();
  const open = useSelector(
    (state: RootState) => state.clientmodal.isAddClientModalOpen
  );
  const {
    clientName,
    setClientName,
    email,
    setemail,
    status,
    setStatus,
    location,
    setlocation,
    onboardDate,
    setOnboardDate,
    address,
    setAddress,
    handleCreateClient,
  } = useClientManagement();

  return (
    <div className={styles.mainContainerpopup}>
      <Dialog
        open={open} // Controlled by the parent
        fullWidth
        maxWidth="md"
        sx={{
          "& .MuiDialog-paper": {
            borderRadius: "20px",
          },
        }}
      >
        <IconButton
          aria-label="close"
          onClick={() => dispatch(closeAddNewClientModal())}
          className={styles.closeButton}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers className={styles.dialogContent}>
          <Typography >
            1. Client Name <span className={styles.required}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Name Here..."
            margin="dense"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            className={styles.textField}
          />

          <Typography className={styles.inputHeader} >
            2. Client Email <span className={styles.required}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Email Here..."
            margin="dense"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className={styles.textField}
          />

          <Typography className={styles.inputHeader} >
            3. Client Location <span className={styles.required}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Location Here..."
            margin="dense"
            value={location}
            onChange={(e) => setlocation(e.target.value)}
            className={styles.textField}
          />
          <Typography className={styles.inputHeader} >
            3. Client Address <span className={styles.required}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Location Here..."
            margin="dense"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className={styles.textField}
          />

          <Typography className={styles.inputHeader} >
            5. Select categories from each{" "}
            <span className={styles.required}>*</span>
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
              isMultiple={false}
              options={["Active", "Inactive"]}
              title="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className={styles.dropdown}
            />
          </div>

          <Typography className={styles.inputHeader} >
            6. Client onboard date <span className={styles.required}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Client onboard date Here..."
            margin="dense"
            value={onboardDate ? onboardDate.toISOString().split("T")[0] : ""}
            onChange={(e) => setOnboardDate(new Date(e.target.value))}
            className={styles.textField}
          />
          <PrimaryButton
            className={styles.modalCreateClientbutton}
            onClick={handleCreateClient}
          >
            Create
          </PrimaryButton>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AddNewClient;
