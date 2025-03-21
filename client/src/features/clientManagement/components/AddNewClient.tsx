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
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers sx={{ padding: 5 }}>
          <Typography variant="subtitle1" gutterBottom>
            1. Client Name <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Name Here..."
            margin="dense"
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
            sx={{ borderRadius: "8px" }}
          />

          <Typography sx={{ marginTop: 2, mb: 2 }}>
            2. Client Email <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Email Here..."
            margin="dense"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            sx={{ borderRadius: "8px" }}
          />

          <Typography sx={{ marginTop: 2, mb: 2 }}>
            3. Client Location <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Location Here..."
            margin="dense"
            value={location}
            onChange={(e) => setlocation(e.target.value)}
            sx={{ borderRadius: "8px" }}
          />
          <Typography sx={{ marginTop: 2, mb: 2 }}>
            3. Client Address <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Write Location Here..."
            margin="dense"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            sx={{ borderRadius: "8px" }}
          />

          <Typography sx={{ marginTop: 2, mb: 2 }}>
            5. Select categories from each{" "}
            <span style={{ color: "red" }}>*</span>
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
              sx={{ borderRadius: "8px", marginBottom: "1rem" }}
            />
          </div>

          <Typography sx={{ marginTop: 2, mb: 2 }}>
            6. Client onboard date <span style={{ color: "red" }}>*</span>
          </Typography>
          <TextField
            fullWidth
            placeholder="Client onboard date Here..."
            margin="dense"
            value={onboardDate ? onboardDate.toISOString().split("T")[0] : ""}
            onChange={(e) => setOnboardDate(new Date(e.target.value))}
            sx={{ borderRadius: "8px" }}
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
