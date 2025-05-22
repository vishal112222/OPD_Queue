import { List, ListItem, Box, Typography, Collapse } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import stakeholderConfig from "../configFiles/stakeholderConfig";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import useAssessment from "../useAssessmentView";
import styles from "./AssessmentComponents.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import DeviceAssessmentTable from "./DeviceAssessmentTable";
const StakeholderAssessment = () => {
  const {
    selectedReq,
    selectedControl,
    setSelectedReq,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    setDrawerOpen,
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

  const buttonWidth =
    stakeholderConfig.length > 7
      ? "calc(100% / 7)"
      : `calc(100% / ${stakeholderConfig.length})`;

  return (
    <Box className={styles.stakeholderAssessmentContainer}>
      {/* Header */}

      <Box className={styles.stakeholderHeader}>
        {stakeholderConfig.map((req) => (
          <div
            key={req.id}
            className={`${styles.stakeholderButton} ${
              selectedReq === req.reqName ? styles.selected : styles.unselected
            }`}
            onClick={() => setSelectedReq(req.reqName)}
            style={{ flex: `0 0 ${buttonWidth}` }}
          >
            {req.reqName}
          </div>
        ))}
      </Box>

      <Box className={styles.stakeholderSidebarContainer}>
        {/* Sidebar */}
        <div className={styles.stakeholderSidebar}>
          {stakeholderConfig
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
            ))}
        </div>
        <div className={styles.stakeholderBody}>
          <Box className={styles.stakeholderResizeableLayout}>
            <Box className={styles.stakeholderBodyHeader}>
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

            {/* Right Panel - Expandable Panel */}
            <Box className={styles.expandablePanelContainer}>
              <ExpandablePanel />
            </Box>
          </Box>
          <div className={styles.stakeholderRightSidebar}>
            <ArrowLeftIcon
              className={styles.arrowLeftIcon}
              onClick={() => setDrawerOpen(true)}
            />
            <AssessmentDrawer />
          </div>
        </div>
      </Box>
    </Box>
  );
};

export default StakeholderAssessment;
