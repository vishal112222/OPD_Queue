import style from "./AssessmentComponents.module.css";
import { List, ListItem, Box, Typography, Collapse } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import AssessmentTable from "./AssessmentTable";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import useAssessment from "../useAssessmentView";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
const RequirementAssessment = () => {
  const {
    selectedReq,
    selectedControl,
    setSelectedReq,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    setDrawerOpen,
    reqConfig,
    header
  } = useAssessment();

  console.log("req data check",header)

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
    <Box className={style.reqContainer}>
      <Box position="relative">
        <div className={style.reqHeader}>
          {reqConfig.map((req) => (
            <div
              key={req.reqName}
              className={`${style.reqButton} ${
                selectedReq === req.reqName ? style.selected : ""
              }`}
              onClick={() => setSelectedReq(req.reqName)}
              style={{
                cursor:"pointer",
                borderRadius:
                  req.reqName === "Req-1"
                    ? "15px 0px 0px 0px"
                    : req.reqName === "Req-12"
                    ? "0px 15px 0px 0px"
                    : "0px 0px 0px 0px",
              }}
            >
              {req.reqName}
            </div>
          ))}
        </div>
      </Box>
      {/* Content Area */}
      <Box className={style.reqContentArea}>
        {/* Sidebar */}
        <div className={style.stakeholderSidebar}>
          {reqConfig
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
                        sx={{ pl: 4 }}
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
        <div className={style.reqControlDataContainer}>
          <div className={style.reqResizeableLayout}>
            <Box>
              <Box className={style.reqBodyTopSection}>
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
              <AssessmentTable data={data} />
            </Box>

            {/* Right Panel - Expandable Panel */}
            <Box className={style.expandablePanelContainer}>
              <ExpandablePanel />
            </Box>
          </div>
          <div className={style.reqRightSidebar}>
            <ArrowLeftIcon
              className={style.arrowLeftIcon}
              onClick={() => setDrawerOpen(true)}
            />
            <AssessmentDrawer />
          </div>
        </div>
      </Box>
    </Box>
  );
};

export default RequirementAssessment;
