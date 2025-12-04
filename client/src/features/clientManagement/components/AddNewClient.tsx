import {
  Dialog,
  DialogContent,
  Typography,
  IconButton,
  Box,
  Modal,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import CommonTextField from "../../../common/ui/CommonTextField";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import styles from "./AddNewClient.module.css";
import useClientManagement from "../useClientManagement";
import { Upload } from 'lucide-react';

const AddNewClient = () => {
  const {
    handleClose,
    open,
    selectedLogoFile,
    setOpenLogoModal,
    logoPreviewUrl,    
    handleLogoModalClose,
    handleLogoUpload,
    handleLogoFileSelect,
    websiteError,
    setWebsiteError,
    leadershipNumberError,
    setLeadershipNumberError,
    pocNumberError,
    setPocNumberError,
    fileInputRef,
    isUploadingLogo,
    openLogoModal,
    clientName,
    setClientName,
    businessName,
    setBusinessEntity,
    demography,
    setDemography,
    industry,
    setIndustry,
    businessEntity,
    entitySize,
    setEntitySize,
    websiteLink,
    setWebsiteLink,
    companyLogo,
    pocName,
    setPocName,
    pocContactNumber,
    setPocContactNumber,
    pocEmailId,
    setPocEmailId,
    setBusinessName,
    handleCreateClient,
    isEditMode, 
    demographyOptions,
    entitySizeOptions,
    businessEntityOptions,  
    industryOptions,   
    handleFieldChange,
    leadershipContactNo,
    leadershipEmailId,
    leadershipName,
    setLeadershipContactNo,
    setLeadershipEmailId,
    setLeadershipName,
  } = useClientManagement();
  
  return (
    <>
      <div className={styles.dialog}>
        <Dialog
          open={open}
          fullWidth
          maxWidth="md"
          scroll="paper"
          onClose={handleClose}
          PaperProps={{
            className: styles.dialogPaper,
          }}
        >
          <Box className={styles.dialogHeader}>
            <Typography variant="h3" className={styles.dialogTitle}>
              {isEditMode ? "Edit Client" : "Add New Client"}
            </Typography>

            <Typography className={styles.closeButton}>
              <IconButton aria-label="close" onClick={handleClose}>
                <CloseIcon />
              </IconButton>
            </Typography>
          </Box>

          <DialogContent className={styles.dialogContent}>
            <div className={styles.formRow}>
              {/* Client Name */}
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

              {/* DBA */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Doing business as (DBA){" "}
                  <span className={styles.requiredStar}>*</span>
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

              {/* Demography */}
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

              {/* Industry */}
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

              {/* Business Entity */}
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

              {/* Business Size */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Business size
                </Typography>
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

              {/* Website */}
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

                    const urlRegex =
                      /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,6}(\/\S*)?$/i;

                    setWebsiteError(
                      value && !urlRegex.test(value)
                        ? "Enter a valid website URL"
                        : ""
                    );
                  }}
                  error={!!websiteError}
                />

                {websiteError && (
                  <Typography color="error" variant="caption" className={styles.errorText}>
                    {websiteError}
                  </Typography>
                )}
              </Box>

              {/* Company Logo */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Company logo
                </Typography>

                <Box className={styles.uploadContainer}>
                  <CommonTextField
                    disabled
                    placeholder="Upload company's logo"
                    value={
                      selectedLogoFile
                        ? selectedLogoFile.name
                        : companyLogo || ""
                    }
                  />

                  <IconButton
                    onClick={() => setOpenLogoModal(true)}
                    className={styles.uploadButton}
                  >
                    <FileUploadOutlinedIcon />
                  </IconButton>
                </Box>            
              </Box>

              {/* POC Name */}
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

              {/* POC Contact */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Client POC contact number{" "}
                  <span className={styles.requiredStar}>*</span>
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
                    if (val.length < 10)
                      setPocNumberError("Enter 10 digit number");
                  }}
                  error={!!pocNumberError}
                />

                {pocNumberError && (
                  <Typography color="error" variant="caption" className={styles.errorText}>
                    {pocNumberError}
                  </Typography>
                )}
              </Box>

              {/* POC Email */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Client POC email id{" "}
                  <span className={styles.requiredStar}>*</span>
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

              {/* Leadership Name */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Client leadership name{" "}
                  <span className={styles.requiredStar}>*</span>
                </Typography>

                <CommonTextField
                  value={leadershipName}
                  placeholder="Enter client leadership name"
                  onChange={(e) => {
                    setLeadershipName(e.target.value);
                    handleFieldChange("leadershipName", e.target.value);
                  }}
                />
              </Box>

              {/* Leadership Contact */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Client leadership contact number{" "}
                  <span className={styles.requiredStar}>*</span>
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
                    if (val.length < 10)
                      setLeadershipNumberError("Enter 10 digit number");
                  }}
                  error={!!leadershipNumberError}
                />

                {leadershipNumberError && (
                  <Typography color="error" variant="caption" className={styles.errorText}>
                    {leadershipNumberError}
                  </Typography>
                )}
              </Box>

              {/* Leadership Email */}
              <Box className={styles.formField}>
                <Typography className={styles.formFieldLabel}>
                  Client leadership email id{" "}
                  <span className={styles.requiredStar}>*</span>
                </Typography>

                <CommonTextField
                  value={leadershipEmailId}
                  placeholder="Enter client leadership email id"
                  onChange={(e) => {
                    setLeadershipEmailId(e.target.value);
                    handleFieldChange("leadershipEmailId", e.target.value);
                  }}
                />
              </Box>

              {/* Submit */}
              <Box className={styles.addButtonWrapper}>
                <Box
                  component="button"
                  onClick={handleCreateClient}
                  className={styles.addButton}
                >
                  {isEditMode ? "Update" : "+ Add"}
                </Box>
              </Box>

              {/* Footer */}
              <p className={styles.bottomText}>
                All fields marked with{" "}
                <span className={styles.requiredStar}>*</span> are mandatory and must be filled to proceed.
              </p>

              {/* STYLED S3 LOGO UPLOAD MODAL */}
              <Modal open={openLogoModal} onClose={handleLogoModalClose}>
                <Box className={styles.modalBox}>
                  {/* Header */}
                  <Box className={styles.modalHeader}>
                    <h2 className={styles.modalTitle}>
                      Upload Image
                    </h2>

                    <IconButton
                      onClick={handleLogoModalClose}
                      className={styles.modalCloseButton}
                    >
                      <CloseIcon />
                    </IconButton>
                  </Box>

                  {/* Upload Area */}
                  <Box className={styles.modalContent}>
                    <Box
                      onClick={() => fileInputRef.current?.click()}
                      className={styles.uploadArea}
                    >
                      <Upload className={styles.uploadIcon} />

                      <Typography className={styles.uploadMainText}>
                        {selectedLogoFile
                          ? selectedLogoFile.name
                          : "Upload or Drop your logo"}
                      </Typography>

                      <Typography className={styles.uploadSubText}>
                        JPG, PNG up to 200 Kb
                      </Typography>

                      <input
                        type="file"
                        ref={fileInputRef}
                        hidden
                        accept="image/jpeg,image/jpg,image/png"
                        onChange={handleLogoFileSelect}
                      />
                    </Box>

                    {/* Preview */}
                    {logoPreviewUrl && selectedLogoFile && (
                      <Box className={styles.previewBox}>
                        <img
                          src={logoPreviewUrl}
                          alt="Logo Preview"
                          className={styles.previewImage}
                        />
                      </Box>
                    )}

                    {/* Action Buttons */}
                    <Box className={styles.actionButtons}>             

                      <Button
                        variant="contained"
                        
                        onClick={handleLogoUpload}
                        disabled={isUploadingLogo || !selectedLogoFile}
                        className={styles.saveButton}
                      >
                        {isUploadingLogo ? "Uploading..." : "Save"}
                      </Button>
                    </Box>
                  </Box>
                </Box>
              </Modal>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default AddNewClient;