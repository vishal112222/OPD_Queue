import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  Typography,
  IconButton,
  Box,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "../../../redux/store";
import { addClient, closeAddNewClientModal } from "../../../redux/AddNewClientSlice";
import TextInput from "../../../common/ui/TextInput";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import styles from "./AddNewClient.module.css"; // Import the CSS module

const AddNewClient = () => {
  const dispatch = useAppDispatch();
  const open = useSelector(
    (state: RootState) => state.clientmodal.isAddClientModalOpen
  );

  // State for form fields
  const [clientName, setClientName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [demography, setDemography] = useState("");
  const [industry, setIndustry] = useState("");
  const [businessEntity, setBusinessEntity] = useState("");
  const [entitySize, setEntitySize] = useState("");
  const [websiteLink, setWebsiteLink] = useState("");
  const [companyLogo, setCompanyLogo] = useState("");
  const [pocName, setPocName] = useState("");
  const [pocContactNumber, setPocContactNumber] = useState("");
  const [pocEmailId, setPocEmailId] = useState("");

  const handleClose = () => {
    dispatch(closeAddNewClientModal());
  };

  const handleSubmit = () => {
    dispatch(
        addClient({
            clientId: Math.random().toString(36).substr(2, 9), // Random ID generation
            clientName,
            businessName,
            demography,
            industry,
            businessEntity,
            entitySize,
            websiteLink,
            companyLogo,
            pocName,
            pocContactNumber,
            pocEmailId,
            dateAdded: new Date().toLocaleDateString(), // Current date when the client is added
        })
    );

    // Reset form values
    setClientName("");
    setBusinessName("");
    setDemography("India");
    setIndustry("Banking");
    setBusinessEntity("Payment Gateway");
    setEntitySize("Big merchant");
    setWebsiteLink("");
    setCompanyLogo("");
    setPocName("");
    setPocContactNumber("");
    setPocEmailId("");

    // Close modal
    handleClose();
};





  return (
    <Dialog
      open={open}
      fullWidth
      maxWidth="md"
      onClose={handleClose}
      PaperProps={{
        sx: {
          borderRadius: "12px",
          overflow: "hidden",
          height: "90%",
          width:"80%"
        }
      }}
    >
      <Box className={styles.dialogHeader}>
        <Typography variant="h3" className={styles.dialogTitle}>
          Add New Client
        </Typography>
        <IconButton aria-label="close" onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </Box>

      <DialogContent className={styles.dialogContent}>
        <Box className={styles.formRow}>
          {/* First row */}
          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Client name
            </Typography>
            <TextInput
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
          </Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Doing business as (DBA)
            </Typography>
            <TextInput
              value={businessName}
              onChange={(e) => setBusinessName(e.target.value)}
            />
          </Box>

       
          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Demography
            </Typography>
            <SelectDropdown
              options={["India", "USA", "UK", "Australia"]}
              title="Demography"
              value={demography}
              onChange={(e) => setDemography(e.target.value)}
              className={styles.selectDropdown}
            />
          </Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Industry
            </Typography>
            <SelectDropdown
              options={["Banking", "Technology", "Healthcare", "Retail"]}
              title="Industry"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              className={styles.selectDropdown}
            />
          </Box>

   
          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Business entity
            </Typography>
            <SelectDropdown
              options={["Payment Gateway", "Corporation", "LLC", "Partnership"]}
              title="Business entity"
              value={businessEntity}
              onChange={(e) => setBusinessEntity(e.target.value)}
              className={styles.selectDropdown}
            />
          </Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Entity size
            </Typography>
            <SelectDropdown
              options={["Big merchant", "Small", "Medium", "Enterprise"]}
              title="Entity size"
              value={entitySize}
              onChange={(e) => setEntitySize(e.target.value)}
              className={styles.selectDropdown}
            />
          </Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              Website link
            </Typography>
            <TextInput
              value={websiteLink}
              onChange={(e) => setWebsiteLink(e.target.value)}
            />
          </Box>

          <Box className={styles.formField}>
  <Typography variant="body1" className={styles.formFieldLabel}>
    Company logo
  </Typography>
  <Box className={styles.uploadContainer}>
    <TextInput
      value={companyLogo}
      onChange={(e) => setCompanyLogo(e.target.value)}
      className={styles.logoInput}
    />
    <IconButton 
      component="label"
      className={styles.uploadButton}
    >
      <TextInput
        type="file"
        hidden
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) {
            setCompanyLogo(file.name);
          }
        }}
      />
      <FileUploadOutlinedIcon />
    </IconButton>
  </Box>
</Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              POC name
            </Typography>
            <TextInput
              value={pocName}
              onChange={(e) => setPocName(e.target.value)}
            />
          </Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              POC Contact number
            </Typography>
            <TextInput
              value={pocContactNumber}
              onChange={(e) => setPocContactNumber(e.target.value)}
            />
          </Box>

          <Box className={styles.formField}>
            <Typography variant="body1" className={styles.formFieldLabel}>
              POC email id
            </Typography>
            <TextInput
              value={pocEmailId}
              onChange={(e) => setPocEmailId(e.target.value)}
            />
          </Box>
        </Box>

        <Box className={styles.addButtonWrapper}>
          <Box
            component="button"
            onClick={handleSubmit}
            className={styles.addButton}
          >
            Add
          </Box>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default AddNewClient;
