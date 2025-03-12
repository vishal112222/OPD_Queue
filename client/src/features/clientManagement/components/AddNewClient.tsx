import { useState } from "react";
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
import { addClient } from "../../../redux/AddNewClientSlice";
import { closeAddNewClientModal } from "../../../redux/AddNewClientSlice";

const AddNewClient = () => {
  const dispatch = useAppDispatch();
  const open = useSelector(
    (state: RootState) => state.clientmodal.isAddClientModalOpen
  );
  const { handleAddNewClientClose } = useClientManagement();

  const [clientName, setClientName] = useState("");
  const [email, setemail] = useState("");
  const [status, setStatus] = useState("");
  const [location, setlocation] = useState("");
  const [onboardDate, setOnboardDate] = useState(new Date());
  const [address, setAddress] = useState("");
  // const [clientDescription, setClientDescription] = useState("");

  const handleCreateClient = async  () => {
    if (!clientName || !email || !status || !location || !address) {
      alert("Please fill in all required fields.");
      return;
    }

    const clientData = {
      clientName,
      onboardDate:onboardDate.toISOString().split("T")[0],  //Need to stringify the date.
      location,
      email,
      address,
      status,
    };

    console.log("Client Data before dispatching: ", clientData); 

    try {
      console.log("inside the try block")
      console.log("Client data:", clientData);
      await dispatch(addClient(clientData)); // Issue creating line 
      console.log("Dispatch completed");
      dispatch(closeAddNewClientModal());
      handleAddNewClientClose();
  
      // Reset form fields
      setClientName("");
      setemail("");
      setStatus("");
      setAddress("");
      setlocation("");
      setOnboardDate(new Date());
  
      alert("Client created successfully!");
    } catch (error) {
      alert(`Failed to create client: ${error}`);
    }
  };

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
