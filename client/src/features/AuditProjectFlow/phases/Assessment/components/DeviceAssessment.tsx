import {
  List,
  ListItem,
  Box,
  Typography,
  Collapse,
  Select,
  SelectChangeEvent,
  OutlinedInput,
  InputAdornment,
  FormControl,
  MenuItem,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import deviceConfig from "../configFiles/deviceConfig";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import useAssessment from "../useAssessmentView";
import styles from "./AssessmentComponents.module.css";
import DeviceAssessmentTable from "./DeviceAssessmentTable";

const DeviceAssessment = () => {
  const {
    sidebarOpen,
    selectedReq,
    selectedControl,
    setSelectedReq,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    setDrawerOpen,
    phaseType,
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

  const handleChange =
    (setter: (value: string) => void) => (event: SelectChangeEvent<string>) => {
      setter(event.target.value);
    };
  return (
    <Box className={styles.assessmentDeviceContainer}>
      <div>
        <FormControl className={styles.formControl}>
          <Select
            value={phaseType}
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
        {/* Sidebar */}
        <div className={styles.stakeholderSidebar}>
          {deviceConfig
            .find((req) => req.reqName === selectedReq)
            ?.subReq?.map((subReq) => (
              <Box key={subReq.id}>
                <ListItem
                  component="button"
                  onClick={() => handleSubReqToggle(String(subReq.id))}
                >
                  <Typography variant="body2">{subReq.title}</Typography>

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
                        component="button"
                        key={control.id}
                        onClick={() => handleControlClick(control)}
                      >
                        <Typography variant="body2">{control.title}</Typography>
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              </Box>
            )) ?? []}
        </div>
      </div>
      <div className={styles.controlDataContainer}>
        <div className={styles.controlHeaderContainer}>
          {deviceConfig.map((req) => (
            <div
              key={req.id}
              className={`${styles.reqButton} ${
                selectedReq === req.reqName ? styles.selected : ""
              }`}
              onClick={() => setSelectedReq(req.reqName)}
            >
              {req.reqName}
            </div>
          ))}
        </div>
        <div
          className={`${styles.controlBodyContainer} ${
            sidebarOpen ? "" : styles.sidebarOpen
          }`}
        >
          <Box className={styles.resizableLayout}>
            <Box>
              <Box className={styles.topSection}>
                <Box>
                  {selectedControl ? (
                    <pre
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          bgcolor: "#E6F5FF",
                          color: "#008BE8",
                          p: 1,
                          textAlign: "center",
                          borderRadius: "25%",
                        }}
                      >
                        {selectedControl.title}
                      </Typography>
                      <Typography variant="body2">
                        Ensure that firewall and router configuration standards
                        are established and applied for devices with the
                        Cardholder Data Environment
                      </Typography>
                    </pre>
                  ) : (
                    <Typography variant="body2">
                      Select a control to view its details.
                    </Typography>
                  )}
                </Box>
                <PrimaryButton
                  children={"Send Gap Report"}
                  onClick={() => {}}
                />
              </Box>

              <DeviceAssessmentTable data={data} />
            </Box>
            <Box className={styles.expandablePanelContainer}>
              <ExpandablePanel />
            </Box>
          </Box>
          <div className={styles.rightDrawer}>
            <ArrowLeftIcon
              className={styles.arrowLeftIcon}
              onClick={() => setDrawerOpen(true)}
            />
            <AssessmentDrawer />
          </div>
        </div>
      </div>
    </Box>
  );
};

export default DeviceAssessment;
