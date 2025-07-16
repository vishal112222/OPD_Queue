/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  List,
  ListItem,
  Box,
  Typography,
  Collapse,
  Tooltip,
  IconButton,
} from "@mui/material";
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import styles from "./AssessmentComponents.module.css";
import AssessmentTable from "./AssessmentTable";
import { DataControl } from "../../../../../common/config/controlData";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useEffect } from "react";
import {
  resetActiveFilterRedux,
  resetSelectedControlNoGap,
  resetSelectedReqNoGap,
  resetSelectedSubReqNoGap,
  resetsetAEInternalAssesorGap,
} from "../../../../../redux/GapsRemediationSlice";
import useAEInternal from "../useAEInternal";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";

const StakeholderAssessment = () => {
  const {
    selectedReq,
    selectedControl,
    setSelectedReq,
    openSubReq,
    handleSubReqToggle,
    handleControlClick,
    aeStakeHolder,
    aeIntial,
    fetchcontrolAE,
    aeSidebar,
    handleMouseDown,
    topHeight,
    dispatch,
  } = useAEInternal();

  const buttonWidth =
    aeStakeHolder.length > 7
      ? "calc(100% / 7)"
      : `calc(100% / ${aeStakeHolder.length})`;
   const {
      selectedControlNoGap,
      selectedSubReqNoGap,
      selectedReqNoGap,
      selectedAEInternalAssessorGap,
      ActiveFilter,
    } = useSelector((state: RootState) => state.gapsRemediation);

  useEffect(() => {
    const reqNo = selectedReqNoGap;
    const controlNo = selectedControlNoGap;
    const subControlId = selectedSubReqNoGap;
    const selectedAEInternalAssessor = selectedAEInternalAssessorGap;

    // Bail early if values are missing
    if (!reqNo || !controlNo || !subControlId || !selectedAEInternalAssessor)
      return;

    setTimeout(() => {
      setSelectedReq(selectedAEInternalAssessor);
      handleControlClick({ title: controlNo });
    }, 100); // Delay to ensure aeSidebar is updated
    return () => {
      console.log("cleanup");
      dispatch(resetSelectedReqNoGap());
      dispatch(resetSelectedControlNoGap());
      dispatch(resetSelectedSubReqNoGap());
      dispatch(resetActiveFilterRedux());
      dispatch(resetsetAEInternalAssesorGap());
    };
  }, [
    selectedReqNoGap,
    selectedControlNoGap,
    selectedSubReqNoGap,
    selectedAEInternalAssessorGap,
    dispatch,
    ActiveFilter,
    handleSubReqToggle,
  ]);

  useEffect(() => {
    return () => {
      dispatch(resetSelectedReqNoGap());
      dispatch(resetSelectedControlNoGap());
      dispatch(resetSelectedSubReqNoGap());
      dispatch(resetActiveFilterRedux());
      dispatch(resetsetAEInternalAssesorGap());
    };
  }, [dispatch]);
  return (
    <Box className={styles.reqContainer}>
      <Box position="relative">
        <div className={styles.reqHeader}>
          {aeStakeHolder.map((req) => (
            <div
              key={req}
              className={`${styles.stakeholderButton} ${
                selectedReq === req ? styles.selected : styles.unselected
              }`}
              onClick={() => {
                setSelectedReq(req);
                fetchcontrolAE(req);
              }}
              style={{ flex: `0 0 ${buttonWidth}` }}
            >
              {req}
            </div>
          ))}
        </div>
      </Box>

      <Box className={styles.reqContentArea}>
        {/* Sidebar */}
        <div className={styles.stakeholderSidebar}>
          {aeSidebar.map((subReq, index) => (
            <Box key={index}>
              <ListItem
                component="button"
                onClick={() => handleSubReqToggle(subReq.title)}
              >
                <Typography variant="body2">{subReq.title}</Typography>
                {openSubReq[subReq.title] ? <ExpandLess /> : <ExpandMore />}
              </ListItem>

              <Collapse
                in={openSubReq[subReq.title]}
                timeout="auto"
                unmountOnExit
              >
                <List component="div" disablePadding>
                  {subReq.controls.map((control, idx) => (
                    <ListItem
                      component="button"
                      key={idx}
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
        <div className={styles.reqControlDataContainer}>
          <div className={styles.reqResizeableLayout}>
            <div className={styles.leftBar}>
              <div className={styles.contentTopSection}>
                {selectedControl && (
                  <pre
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <Typography className={styles.customTypographyButton}>
                      {selectedControl.title.replace(/Control-/g, "")}
                    </Typography>
                    <Typography className={styles.customTypography}>
                      {DataControl[selectedControl.title]
                        ?.replace(/\n/g, " ")
                        .slice(0, 133)
                        .concat(
                          DataControl[selectedControl.title].length > 133
                            ? "..."
                            : ""
                        )}
                    </Typography>
                    <Tooltip
                      title={DataControl[selectedControl.title]}
                      placement="top"
                    >
                      <IconButton size="small">
                        <InfoOutlinedIcon fontSize="small" />
                      </IconButton>
                    </Tooltip>
                  </pre>
                )}
                {aeIntial && <AssessmentTable data={[aeIntial]} />}
              </div>
              <div className={styles.dragBar} onMouseDown={handleMouseDown} />
              <Box
                className={styles.expandablePanelContainer}
                style={{ height: `${100 - topHeight}%` }}
              >
                <ExpandablePanel />
              </Box>
            </div>

            <div className={styles.rightDrawer1}>
              <AssessmentDrawer />
            </div>
          </div>
        </div>
      </Box>
    </Box>
  );
};

export default StakeholderAssessment;
