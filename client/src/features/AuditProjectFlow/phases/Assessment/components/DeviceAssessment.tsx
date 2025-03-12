import "./ResizableLayout.css";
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
const drawerWidth = 180;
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
        <Box position="relative" sx={{ zIndex: 1001, height: "60px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderRadius: "15px",
            }}
          >
            {deviceConfig.map((req) => (
              <Button
                key={req.id}
                color="inherit"
                onClick={() => setSelectedReq(req.id)}
                sx={{
                  flexGrow: 1,
                  padding: 3,
                  color:
                    selectedReq === req.id ? "#f4f4f4" : "rgb(219, 31, 66)",
                  height: "30px",
                  backgroundColor:
                    selectedReq === req.id
                      ? "rgb(219, 31, 66)"
                      : "rgba(178, 18, 48, 0.2)",
                  borderRadius: "0px",
                  fontSize: "12px",
                  minWidth: 0, // Ensures buttons shrink properly
                  textTransform: "capitalize",
                }}
              >
                {req.reqName}
              </Button>
            ))}
          </div>
        </Box>

        <Box
          sx={{ display: "flex", flexGrow: 1, overflow: "hidden", mt: "-12px" }}
        >
          <div
            style={{
              flexGrow: 1,
              padding: 0,
              marginLeft: sidebarOpen ? "10px" : 0,
              transition: "margin-left 0.3s ease-in-out",
              display: "flex",
              flexDirection: "row",
            }}
          >
            <Box className="resizable-layout" sx={{ pt: 2, pr: 2 }}>
              <Box className="top-section">
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "16px",
                    mb: 2,
                  }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        overflowY: "auto",
                        display: "flex",
                        flexDirection: "column",
                        gap: "16px",
                      }}
                    >
                      Control Data
                    </Typography>
                    {selectedControl ? (
                      <pre>{JSON.stringify(selectedControl, null, 2)}</pre>
                    ) : (
                      <Typography sx={{ fontSize: "14px" }}>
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
              <Box className="expandable-panel">
                <ExpandablePanel
                  selectedDeviceName={
                    selectedControl
                      ? selectedControl.deviceName
                      : "No device selected"
                  }
                />
              </Box>
            </Box>
            <div
              style={{
                backgroundColor: "#f4f4f4",
                width: "5%",
                height: "100vh", // Fixed height
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "start",
              }}
            >
              <ArrowLeftIcon
                sx={{
                  fontSize: "50px",
                  color: "black",
                  cursor: "pointer",
                }}
                onClick={() => setDrawerOpen(true)}
              />
              <AssessmentDrawer
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                seletedSubReq={JSON.stringify(selectedControl, null, 2)}
              />
            </div>
          </div>
        </Box>
      </div>
    </Box>
  );
};

export default DeviceAssessment;
