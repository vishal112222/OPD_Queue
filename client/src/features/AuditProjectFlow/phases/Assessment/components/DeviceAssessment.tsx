// import "./ResizableLayout.css";
import {
  Button,
  Drawer,
  List,
  ListItem,
  Box,
  Typography,
  Collapse,
  Select,
  OutlinedInput,
  InputAdornment,
  FormControl,
  MenuItem,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import deviceConfig from "../configFiles/deviceConfig";
import AssessmentTable from "./AssessmentTable";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import useAssessment from "../useAssessmentView";
import styles from "./AssessmentComponents.module.css";

const DeviceAssessment = () => {
  const {
    drawerOpen,
    sidebarOpen,
    selectedReq,
    selectedControl,
    setSelectedReq,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    setDrawerOpen,
    PhaseType,
    setPhaseType,
  } = useAssessment();

  const data = [
    {
      DeviceType: "Firewall",
      Questionnaire: "Firewall 00_Questionnaire",
      Stakeholder: "AR Stakeholder - John Doe",
      DeviceReference: [
        {
          DeviceName: "Perimeter Firewall",
          AssessmentQuestion: "Question Description",
          ClientResponse: "Client Response",
          QuestionFinding: "In Place",
          ResponseReason: "This will be the reason for client's response",
        },
        {
          DeviceName: "Core Router",
          AssessmentQuestion: "Router Assessment Question",
          ClientResponse: "Router Client Response",
          QuestionFinding: "In Place",
          ResponseReason: "This will be the reason for router's response",
        },
      ],
      Comments: [
        {
          Date: "12 Dec 2024",
          Comment: "This is comment data",
        },
        {
          Date: "14 Dec 2024",
          Comment: "This is second comment's data",
        },
      ],
    },
    {
      DeviceType: "Router",
      Questionnaire: "Router 01_Questionnaire",
      Stakeholder: "Network Stakeholder - Jane Smith",
      DeviceReference: [
        {
          DeviceName: "Branch Router",
          AssessmentQuestion: "Branch Router Assessment Question",
          ClientResponse: "Branch Router Client Response",
          QuestionFinding: "Not in Place",
          ResponseReason: "Reason for Branch Router response",
        },
        {
          DeviceName: "Data Center Router",
          AssessmentQuestion: "Data Center Router Assessment Question",
          ClientResponse: "Data Center Router Client Response",
          QuestionFinding: "Not Applicable",
          ResponseReason: "Reason for Data Center Router response",
        },
      ],
      Comments: [
        {
          Date: "10 Jan 2025",
          Comment: "Router-specific comment",
        },
        {
          Date: "12 Jan 2025",
          Comment: "Additional Router comment",
        },
      ],
    },
  ];

  const handleChange = (setter: any) => (event: any) => {
    setter(event.target.value);
  };
  return (
    <Box
    className={styles.assessmentDeviceContainer}

    >
      <div>
        <FormControl variant="outlined" className={styles.formControl}>
          <Select
            value={PhaseType}
            onChange={handleChange(setPhaseType)}
            labelId="phase-select-label"
            id="phase-select"
            input={
              <OutlinedInput
                startAdornment={
                  <InputAdornment position="start">Device:</InputAdornment>
                }
              />
            }
            sx={{
              backgroundColor: "#FFFFFF",
              borderRadius: "24px",
              height: "45px",
            }}
          >
            <MenuItem value="Router">
              <Typography>Router</Typography>
            </MenuItem>
            <MenuItem value="Switches">
              <Typography>Switches</Typography>
            </MenuItem>
            <MenuItem value="Database">
              <Typography>Database</Typography>
            </MenuItem>
            <MenuItem value="Firewall">
              <Typography>Firewall</Typography>
            </MenuItem>
          </Select>
        </FormControl>
        <div
          className={styles.drawer}
        >
          <Box className={styles.controlListContainer}>
            {deviceConfig
              .find((req) => req.id === selectedReq)
              .subReq.map((subReq) => (
                <Box key={subReq.id}>
                  <ListItem
                    button
                    onClick={() => handleSubReqToggle(subReq.id)}
                  >
                    <Typography variant="body2">
                      {subReq.title}
                    </Typography>

                    {openSubReq[subReq.id] ? <ExpandLess /> : <ExpandMore />}
                  </ListItem>

                  <Collapse
                    in={openSubReq[subReq.id]}
                    timeout="auto"
                    unmountOnExit
                  >
                    <List component="div" disablePadding>
                      {subReq.controls.map((control) => (
                        <ListItem
                          button
                          key={control.id}
                          onClick={() => handleControlClick(control)}
                        >
                          <Typography variant="body2">
                            {control.title}
                          </Typography>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </Box>
              ))}
          </Box>
        </div>
      </div>
      <div className={styles.controlDataContainer}>
          <div
           className={styles.controlHeaderContainer} >
            {deviceConfig.map((req) => (
              <div
                key={req.id}
                className={`${styles.reqButton} ${selectedReq === req.id ? styles.selected : ""}`}
                onClick={() => setSelectedReq(req.id)}
              >
                {req.reqName}
              </div>
            ))}
          </div>
          <div className={`${styles.controlBodyContainer} ${sidebarOpen ? "" : styles.sidebarOpen}`}>
            <Box className={styles.resizableLayout}>
              <Box >
                <Box className={styles.topSection} >
                  <Box>
                    <Typography>
                      Control Data
                    </Typography>
                    {selectedControl ? (
                      <pre>{JSON.stringify(selectedControl, null, 2)}</pre>
                    ) : (
                      <Typography variant="body2">
                        Select a control to view its details.
                      </Typography>
                    )}
                  </Box>

                  <PrimaryButton
                    children={"View Stakeholder"}
                    onClick={() => {}}
                  />
                </Box>

                <AssessmentTable data={data} />
              </Box>
              <Box sx={{
              flex:'0 1 250px',
              backgroundColor: "#fff",
              position: 'relative',
              bottom: 0,
              minWidth:'250px',

            }}>
                <ExpandablePanel
                  selectedDeviceName={
                    selectedControl
                      ? selectedControl.deviceName
                      : "No device selected"
                  }
                />
              </Box>
            </Box>
            <div className={styles.rightDrawer} >
              <ArrowLeftIcon
               className={styles.arrowLeftIcon}
                onClick={() => setDrawerOpen(true)}
              />
              <AssessmentDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                seletedSubReq={JSON.stringify(selectedControl, null, 2)}
              />
            </div>
          </div>
      </div>
    </Box>
  );
};

export default DeviceAssessment;
