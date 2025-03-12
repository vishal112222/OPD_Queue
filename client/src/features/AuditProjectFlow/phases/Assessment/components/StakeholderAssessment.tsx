import "./ResizableLayout.css";
import {
  Button,
  Drawer,
  List,
  ListItem,
  Box,
  Typography,
  Collapse,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";

import stakeholderConfig from "../configFiles/stakeholderConfig";
import AssessmentTable from "./AssessmentTable";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import useAssessment from "../useAssessmentView";
const drawerWidth = 180;
const StakeholderAssessment = () => {
  const {  drawerOpen ,sidebarOpen,selectedReq,selectedControl,setSelectedReq,openSubReq,handleSubReqToggle,handleControlClick,setDrawerOpen} = useAssessment();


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

  return (
    <Box
      sx={{
        flexDirection: "column",
        margin: 2,
        overflow: "hidden",
        borderRadius: "15px 15px 0px 0px",
      }}
    >
      {/* Header */}
      <Box
        position="relative"
        sx={{ zIndex: 1001, height: "60px", overflow: "hidden" }}
      >
        <Box
          position="relative"
          sx={{ zIndex: 1001, height: "60px", overflow: "hidden" }}
        >
          <Box
            sx={{
              display: "flex",
              overflowX: stakeholderConfig.length > 7 ? "auto" : "hidden",
              "&::-webkit-scrollbar": {
                display: "none",
              },
          
            }}
          >
            {stakeholderConfig.map((req) => (
              <Button
                key={req.id}
                color="inherit"
                onClick={() => setSelectedReq(req.id)}
                sx={{
                  flex: `0 0 ${
                    stakeholderConfig.length > 7
                      ? "calc(100% / 7)"
                      : "calc(100% / " + stakeholderConfig.length + ")"
                  }`,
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
                  minWidth: 0,
                  textTransform: "capitalize",
                }}
              >
                {req.reqName}
              </Button>
            ))}
          </Box>
        </Box>
      </Box>

      <Box
        sx={{ display: "flex", flexGrow: 1, overflow: "hidden", mt: "-12px" }}
      >
        {/* Sidebar */}
        <Drawer
          variant="persistent"
          open={sidebarOpen}
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              position: "relative",
              border: "0px",
              zIndex: 998,
              overflow: "hidden",
              bgcolor: "#f4f4f4",
            },
          }}
        >
          <Box sx={{ width: drawerWidth, padding: 3 }}>
            {stakeholderConfig
              .find((req) => req.id === selectedReq)
              .subReq.map((subReq) => (
                <Box key={subReq.id}>
                  <ListItem
                    button
                    onClick={() => handleSubReqToggle(subReq.id)}
                  >
                    <Typography sx={{ fontSize: "12px" }}>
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
                          sx={{ pl: 4 }}
                          onClick={() => handleControlClick(control)}
                        >
                          <Typography sx={{ fontSize: "12px" }}>
                            {control.title}
                          </Typography>
                        </ListItem>
                      ))}
                    </List>
                  </Collapse>
                </Box>
              ))}
          </Box>
        </Drawer>
        <div
          style={{
            flexGrow: 1,
            padding: 1,
            marginLeft: sidebarOpen ? "10px" : 0,
            transition: "margin-left 0.3s ease-in-out",
            display: "flex",
            flexDirection: "row",
          }}
        >
          <Box className="resizable-layout" sx={{ padding: 2 }}>
       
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

                <Button
                  variant="outlined"
                  sx={{
                    width: "auto",
                    textTransform: "none",
                    borderRadius: "24px",
                    color: "white",
                    borderColor: "#d3d3d3",
                    backgroundColor: "#DB1F42",

                    "&:hover": {
                      backgroundColor: "#B32B44",
                    },
                    fontSize: "14px",
                    padding: "6px 16px",
                    boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
                  }}
                >
                  Send Gap Report
                </Button>
              </Box>
              <AssessmentTable data={data} />
            </Box>

            {/* Right Panel - Expandable Panel */}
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
              height: "100vh",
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
    </Box>
  );
};

export default StakeholderAssessment;
