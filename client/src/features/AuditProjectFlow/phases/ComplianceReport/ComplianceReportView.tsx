import React from "react";
import { Box, Stack, Typography, List, ListItem, ListItemButton } from "@mui/material";
import styles from "./complianceReportView.module.css";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
// import DocumentViewer from "./DocumentViewer";
import { useComplianceReportView } from "./useComplianceReportView";
import { Requirement, SubRequirement } from "../../../../redux/complianceReportSlice";
import ContactInfo from "../../../Roc_Parts/Part_1/components/ContactInfo";
import BusinessOverview from "../../../Roc_Parts/Part_1/components/BusinessOverview";
import ScopeOfWork from "../../../Roc_Parts/Part_1/components/ScopeOfWork";
import ReviewedEnv from "../../../Roc_Parts/Part_1/components/ReviewedEnv";
import QuarterlyScan from "../../../Roc_Parts/Part_1/components/QuarterlyScan";
import SamplingEvidence from "../../../Roc_Parts/Part_2/Components/SamplingEvidence";

const ComplianceReportView: React.FC = () => {
  const {
    selectedReq,
    selectedSubReq,
    selectedControl,
    pageEdit,
    isChanged,
    handleSubReqClick,
    handleSave,
    togglePageEdit,
    setSelectedReq,
    setSelectedControl,
    handleControlClick,
    data,
  } = useComplianceReportView();

  // Helper function to check if subReq has controls
  const hasControls = (subReq: SubRequirement) => {
    return subReq.controls && subReq.controls.length > 0;
  };

const componentMap: { [key: string]: React.ReactNode } = {
    'Contact Information': <ContactInfo onSubmit={(data) => console.log('Contact Info submitted:', data)} />,
    'Business Overview': <BusinessOverview />,
    'Scope of work': <ScopeOfWork />,
    'Reviewed Environments': <ReviewedEnv />,
    'Quarterly Scans': <QuarterlyScan />,
    'Sampling and Evidences': <SamplingEvidence />,

    // Add more mappings as needed
    // 'Another SubReq Title': <AnotherComponent />,
    // 'Yet Another SubReq Title': <YetAnotherComponent />,
  };

  const getComponentFromMap = (subReq: SubRequirement) => {
    return componentMap[subReq.title] || (
      <div>
        <Typography variant="body1">
          Component for "{subReq.title}" is not implemented yet.
        </Typography>
      </div>
    );
  };

  return (
    <Box className={styles.container}>
      <div className={styles.editBtn}>
        <PrimaryButton
          className={`${styles.editButton} ${isChanged ? styles.changed : styles.saveButton}`}
          onClick={pageEdit ? handleSave : togglePageEdit}
        >
          {pageEdit ? "Save" : "Edit"}
        </PrimaryButton>
      </div>
      <div className={styles.buttonContainer}>
        {data.map((req) => (
          <div
            key={req.id}
            className={`${styles.reqButton} ${selectedReq?.id === req.id ? styles.activeButton : ""}`}
            onClick={() => setSelectedReq(req as Requirement)}
          >
            {req.reqName}
          </div>
        ))}
      </div>
      <Stack direction="row" spacing={2}>
        <div className={styles.sidebar}>
          <List>
            {selectedReq?.subReq.map((sub) => (
              <React.Fragment key={sub.id}>
                <ListItem disablePadding>
                  <ListItemButton
                    className={`${styles.listItem} ${selectedSubReq?.id === sub.id ? styles.activeListItem : ""}`}
                    onClick={() => handleSubReqClick(sub)}
                  >
                    <Typography variant="body1" sx={{ fontSize: "14px", fontWeight: "bold" }}>{sub.title}</Typography>
                  </ListItemButton>
                </ListItem>
                {selectedSubReq?.id === sub.id &&
                  hasControls(selectedSubReq) &&
                  selectedSubReq?.controls?.map((control) => (
                    <ListItem key={control.id} disablePadding>
                      <ListItemButton
                        selected={selectedControl?.id === control.id}
                        onClick={() => {
                          handleControlClick(control);
                          setSelectedControl(control);
                        }}
                        className={`${styles.listItem} ${selectedControl?.id === control.id ? styles.activeListItem : ""}`}
                      >
                         <Typography variant="body1" sx={{ fontSize: "14px" }}>{control.title}</Typography>
                       
                      </ListItemButton>
                    </ListItem>
                  ))}
              </React.Fragment>
            ))}
          </List>
        </div>
        {/* Show DocumentViewer when either selectedControl exists OR selectedSubReq exists without controls */}
        {/* {(selectedControl || (selectedSubReq && !hasControls(selectedSubReq))) && (
          <div className={styles.detailsContainer}>
            <Typography variant="h2" sx={{paddingTop:"1rem"}}>
              {selectedControl ? selectedControl.title : selectedSubReq?.title}
            </Typography>
            <DocumentViewer 
              control={selectedControl} 
              pageEdit={pageEdit} 
              selectedSubReq={selectedSubReq}
            />
          </div>
        )} */}

         {selectedSubReq && (
          <div className={styles.detailsContainer}>
            {/* <Typography variant="h2" sx={{ paddingTop: "1rem" }}>
              {selectedSubReq.title}
            </Typography> */}
            
            {/* Display the appropriate component based on selected subReq */}
            {hasControls(selectedSubReq) ? (
              // If subReq has controls, show message or handle differently
              selectedControl ? (
                <div>
                  <Typography variant="h3" sx={{ paddingTop: "1rem" }}>
                    {selectedControl.title}
                  </Typography>
                  {/* You can add control-specific components here if needed */}
                  <Typography variant="body1">
                    Control-specific content for "{selectedControl.title}"
                  </Typography>
                </div>
              ) : (
                <Typography variant="body1">
                  Please select a control from the left sidebar.s
                </Typography>
              )
            ) : (
              // If subReq doesn't have controls, show the component directly
              getComponentFromMap(selectedSubReq)
            )}
          </div>
        )}
      </Stack>
    </Box>
  );
};

export default ComplianceReportView;