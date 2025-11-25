import {
  Dialog,
  DialogContent,
  Typography,
  IconButton,
  Box,
  DialogTitle,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
import CommonTextField  from "../../../common/ui/CommonTextField"
import SelectDropdown from "../../../common/ui/SelectDropdown";
import styles from "./AddNewClient.module.css"; // Import the CSS module
import useClientManagement from "../useClientManagement";
import { useEffect, useState } from "react";
import useAxios from "../../../api/useAxios";
import { getLookup } from "../../../api/lookup";
import { resetFilters } from "../../../redux/clientManagementSlice";

const AddNewClient = () => {
  const open = useSelector(
    (state: RootState) => state.clientmodal.isAddClientModalOpen
  );
  const {
    clientName,
    setClientName,
    handleClose,
    businessName,
    setBusinessName,
    demography,
    handleCreateClient,
    setDemography,
    industry,
    setIndustry,
    businessEntity,
    setBusinessEntity,
    entitySize,
    setEntitySize,
    websiteLink,
    setWebsiteLink,
    companyLogo,
    setCompanyLogo,
    pocName,
    setPocName,
    pocContactNumber,
    setPocContactNumber,
    pocEmailId,
    setPocEmailId,
    isEditMode,
    demographyOptions,
    setDemographyOptions,
    entitySizeOptions,
    setEntitySizeOptions,
    businessEntityOptions,
    setBusinessEntityOptions,
    industryOptions,
    setIndustryOptions,
    handleFieldChange,
    leadershipContactNo,
    leadershipEmailId,
    leadershipName,
    setLeadershipContactNo,
    setLeadershipEmailId,
    setLeadershipName,
  } = useClientManagement();
  const [openLogoModal, setOpenLogoModal] = useState(false);

  const axiosInstance = useAxios();
  const [pocNumberError, setPocNumberError] = useState("");
  const [leadershipNumberError, setLeadershipNumberError] = useState("");
  const [websiteError, setWebsiteError] = useState("");
  useEffect(() => {
    async function fetchData() {
      try {
        const categories = ["Demography", "Size", "BusinessEntity", "Industry"];

        const responses = await Promise.all(
          categories.map((category) => getLookup(category, axiosInstance))
        );

        setDemographyOptions(responses[0]);
        setEntitySizeOptions(responses[1]);
        setBusinessEntityOptions(responses[2]);
        setIndustryOptions(responses[3]);
      } catch (error) {
        console.error("Error fetching lookup data:", error);
      }
    }
    resetFilters();
    fetchData();
  }, []);

  return (
    <div className={styles.dialog}>
    <Dialog 
      open={open}
      fullWidth
      maxWidth="md"
      scroll="paper"
      onClose={handleClose}
      PaperProps={{
        sx: {
          borderRadius: "12px",                    
          maxHeight: "90vh",
          width: "70%",
        },
      }}
    >
      
      <Box className={styles.dialogHeader}>
        <Typography variant="h3" className={styles.dialogTitle}>
          {isEditMode ? "Edit Client" : "Add New Client"}
        </Typography>
        <Typography className ={styles.closeButton}>
        <IconButton aria-label="close" onClick={handleClose}>
          <CloseIcon />
        </IconButton>
        </Typography>
      </Box>

      <DialogContent className={styles.dialogContent}>
        <div className={styles.formRow}>

  {/** ------------------------------------
       LEFT COLUMN FIELDS
       ------------------------------------ */}
          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client name <span className={styles.requiredStar}>*</span>
            </Typography>
    <CommonTextField
              value={clientName}
      placeholder="Enter client name"
              onChange={(e) => {
                setClientName(e.target.value);
                handleFieldChange("clientName", e.target.value);
              }}
            />
          </Box>
  <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Doing business as (DBA) <span className={styles.requiredStar}>*</span>
    </Typography>
    <CommonTextField
      value={businessName}
      placeholder="Enter DBA"
      onChange={(e) => {
        setBusinessName(e.target.value);
        handleFieldChange("businessName", e.target.value);
      }}
    />
  </Box>
          
<Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Demography <span className={styles.requiredStar}>*</span>
            </Typography>
            <SelectDropdown
              options={demographyOptions}
              value={demography}
      placeholder="Select"
              onChange={(e) => {
                setDemography(e.target.value);
                handleFieldChange("demography", e.target.value);
              }}
            />
          </Box>
 
          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Industry <span className={styles.requiredStar}>*</span>
            </Typography>
    <SelectDropdown
      options={industryOptions}
      value={industry}
      placeholder="Select"
      onChange={(e) => {
        setIndustry(e.target.value);
        handleFieldChange("industry", e.target.value);
      }}
    />
  </Box>
   <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Business entity <span className={styles.requiredStar}>*</span>
            </Typography>
            <SelectDropdown
              options={businessEntityOptions}
              value={businessEntity}
      placeholder="Select"
              onChange={(e) => {
                setBusinessEntity(e.target.value);
                handleFieldChange("businessEntity", e.target.value);
              }}
            />
          </Box>
          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>Business size</Typography>
    <SelectDropdown
      options={entitySizeOptions}
      value={entitySize}
      placeholder="Select"
      onChange={(e) => {
        setEntitySize(e.target.value);
        handleFieldChange("entitySize", e.target.value);
      }}
    />
  </Box>
          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Website link <span className={styles.requiredStar}>*</span>
            </Typography>

    <CommonTextField
    value={websiteLink}
      placeholder="Enter website link"
    onChange={(e) => {
      const value = e.target.value;
      setWebsiteLink(value);
      handleFieldChange("websiteLink", value);
      
      const urlRegex = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,6}(\/\S*)?$/i;
        setWebsiteError(value && !urlRegex.test(value) ? "Enter a valid website URL" : "");
    }}
    error={!!websiteError}
  />

  {websiteError && (
    <Typography color="error" variant="caption" sx={{ ml: 1 }}>
      {websiteError}
    </Typography>
  )}
</Box>

<Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>Company logo</Typography>

    <Box className={styles.uploadContainer}>
      <CommonTextField
        disabled
        placeholder="Upload company's logo"
        value={companyLogo}
      />

      <IconButton
        onClick={() => setOpenLogoModal(true)}
        className={styles.uploadButton}
      >
        <FileUploadOutlinedIcon />
      </IconButton>
    </Box>
  </Box>
          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client POC name <span className={styles.requiredStar}>*</span>
            </Typography>
    <CommonTextField
              value={pocName}
      placeholder="Enter client POC name"
              onChange={(e) => {
                setPocName(e.target.value);
                handleFieldChange("pocName", e.target.value);
              }}
            />
          </Box>
            <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client leadership name <span className={styles.requiredStar}>*</span>
    </Typography>
    <CommonTextField
              value={leadershipName}
      placeholder="Enter client leadership name"
              onChange={(e) => setLeadershipName(e.target.value)}
            />
          </Box>

          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client POC contact number <span className={styles.requiredStar}>*</span>
  </Typography>
  

    <CommonTextField
    value={pocContactNumber}
      placeholder="Enter client POC contact number"
    onChange={(e) => {
        const val = e.target.value.replace(/\D/g, "");
        if (val.length <= 10) {
          setPocContactNumber(val);
          handleFieldChange("pocContactNumber", val);
          setPocNumberError("");
      }
        if (val.length < 10) setPocNumberError("Enter 10 digit number");
    }}
    error={!!pocNumberError}
  />

  {pocNumberError && (
    <Typography color="error" variant="caption" sx={{ ml: 1 }}>
      {pocNumberError}
    </Typography>
  )}
</Box>





  {/** ------------------------------------
       RIGHT COLUMN FIELDS
       ------------------------------------ */}

        


  

  
<Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client leadership contact number <span className={styles.requiredStar}>*</span>
            </Typography>

    <CommonTextField
      value={leadershipContactNo}
      placeholder="Enter client leadership contact number"
      onChange={(e) => {
        const val = e.target.value.replace(/\D/g, "");
        if (val.length <= 10) {
          setLeadershipContactNo(val);
          handleFieldChange("leadershipContactNo", val);
          setLeadershipNumberError("");
        }
        if (val.length < 10) setLeadershipNumberError("Enter 10 digit number");
      }}
      error={!!leadershipNumberError}
            />
          </Box>
          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client POC email id <span className={styles.requiredStar}>*</span>
            </Typography>

    <CommonTextField
              value={pocEmailId}
      placeholder="Enter client POC email id"
              onChange={(e) => {
                setPocEmailId(e.target.value);
                handleFieldChange("pocEmailId", e.target.value);
              }}
            />
          </Box>

          

          <Box className={styles.formField}>
    <Typography className={styles.formFieldLabel}>
      Client leadership email id <span className={styles.requiredStar}>*</span>
  </Typography>
    <CommonTextField
      value={leadershipEmailId}
      placeholder="Enter client leadership email id"
      onChange={(e) => setLeadershipEmailId(e.target.value)}
  />
</Box>

        </div>
<Dialog open={openLogoModal} onClose={() => setOpenLogoModal(false)}>
  <DialogTitle>Upload Company Logo</DialogTitle>

  <DialogContent>
    <input
      type="file"
      accept="image/*"
     onChange={(e) => {
  const file = e.target.files?.[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = () => {
      if (reader.result) {
        setCompanyLogo(reader.result as string);
        handleFieldChange("companyLogo", reader.result as string);
      }
    };
    reader.readAsDataURL(file);

    setOpenLogoModal(false);
  }
}}

    />
  </DialogContent>
</Dialog>


        <Box className={styles.addButtonWrapper}>
          <Box
            component="button"
            onClick={handleCreateClient}
            className={styles.addButton}
          >
            {isEditMode ? "Update" : "+ Add"}
          </Box>
        </Box>
      </DialogContent>
      <p className={styles.bottomText}>All fields marked with <span className={styles.requiredStar}>*</span> are mandatory and must be filled to proceed </p>
    </Dialog>
    </div>
  );
};

export default AddNewClient;
