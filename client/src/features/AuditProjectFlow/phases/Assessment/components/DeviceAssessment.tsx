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
  Tooltip,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import useAssessment from "../useAssessmentView";
import styles from "./AssessmentComponents.module.css";
import AssessmentTable from "./AssessmentTable";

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
    aeIntial,
    deviceDropDown,
    fetchDeviceSideBar,
    deviceSideBar
  } = useAssessment();


  const handleChange =
    (setter: (value: string) => void) => (event: SelectChangeEvent<string>) => {
      const f1 = deviceDropDown
      .find((item) => item.category === event.target.value);
      setter(event.target.value);
      if(f1?.deviceRef[0]) {
        setSelectedReq(f1?.deviceRef[0])
      }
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
          {deviceDropDown.map((dev) => (
            <MenuItem key={dev.category} value={dev.category}>
              <Tooltip title={dev.category}>
                <Typography
                  noWrap
                  sx={{
                    maxWidth: "200px", // adjust width to control truncation length
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {dev.category}
                </Typography>
              </Tooltip>
            </MenuItem>
          ))}

          </Select>
        </FormControl>
        {/* Sidebar */}
        <div className={styles.stakeholderSidebar}>
          {deviceSideBar.map((data) => (
              <Box key={data.subReq}>
                <ListItem
                  component="button"
                  onClick={() => handleSubReqToggle(String(data.subReq))}
                >
                  <Typography variant="body2">{data.subReq}</Typography>

                  {openSubReq[data.subReq] ? <ExpandLess /> : <ExpandMore />}
                </ListItem>

                <Collapse
                  in={openSubReq[data.subReq]}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {data.controls.map((control) => (
                      <ListItem
                        component="button"
                        key={control}
                        onClick={() => handleControlClick(control)}
                      >
                        <Typography variant="body2">{control}</Typography>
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
        {deviceDropDown
          .find((item) => item.category === phaseType)
          ?.deviceRef.map((ref,index) => (
            <div
              key={index}
              className={`${styles.reqButton} ${
                selectedReq === ref ? styles.selected : ""
              }`}
              onClick={() => {setSelectedReq(ref);fetchDeviceSideBar(ref)}}
            >
              {ref}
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
              {aeIntial && (
                <AssessmentTable data={Array.isArray(aeIntial) ? aeIntial : [aeIntial]} />
              )}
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
