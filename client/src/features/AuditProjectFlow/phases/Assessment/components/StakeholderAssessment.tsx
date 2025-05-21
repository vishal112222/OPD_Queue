import { List, ListItem, Box, Typography, Collapse } from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ArrowLeftIcon from "@mui/icons-material/ArrowLeft";
import stakeholderConfig from "../configFiles/stakeholderConfig";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import useAssessment from "../useAssessmentView";
import styles from "./AssessmentComponents.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import AssessmentTable from "./AssessmentTable";
const StakeholderAssessment = () => {
  const {
    selectedReq,
    selectedControl,
    setSelectedReq,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    setDrawerOpen,
    aeStakeHolder,
    aeIntial,
    fetchcontrolAE
  } = useAssessment();

  const buttonWidth =
  aeStakeHolder.length > 7
      ? "calc(100% / 7)"
      : `calc(100% / ${aeStakeHolder.length})`;

  return (
    <Box className={styles.stakeholderAssessmentContainer}>
      <Box className={styles.stakeholderHeader}>
        {aeStakeHolder.map((req) => (
          <div
            key={req}
            className={`${styles.stakeholderButton} ${
              selectedReq === req ? styles.selected : styles.unselected
            }`}
            onClick={() => {console.log("checkit");setSelectedReq(req);fetchcontrolAE(req)}}
            style={{ flex: `0 0 ${buttonWidth}` }}
          >
            {req}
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
            {aeIntial &&  <AssessmentTable data={[aeIntial]} />}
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
