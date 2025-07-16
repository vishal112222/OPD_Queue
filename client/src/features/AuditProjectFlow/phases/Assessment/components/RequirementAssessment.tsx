/* eslint-disable @typescript-eslint/no-explicit-any */
import style from "./AssessmentComponents.module.css";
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
import AssessmentTable from "./AssessmentTable";
import ExpandablePanel from "./ExpandablePanel";
import AssessmentDrawer from "./AssessmentDrawer";
import useAssessment from "../useAssessmentView";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { DataControl } from "../../../../../common/config/controlData";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";
import {
  resetActiveFilterRedux,
  resetSelectedControlNoGap,
  resetSelectedReqNoGap,
  resetSelectedSubReqNoGap,
  resetsetAEInternalAssesorGap,
} from "../../../../../redux/GapsRemediationSlice";
import {
  selectOpenSubReq,
} from "../../../../../redux/assessmentSlice";
const RequirementAssessment = () => {
  const {
    selectedReq,
    selectedControl,
    setSelectedReq,
    handleSubReqToggle,
    handleControlClick,
    reqConfig,
    header,
    dispatch,
  } = useAssessment();
  const {
    selectedControlNoGap,
    selectedSubReqNoGap,
    selectedReqNoGap,
    selectedAEInternalAssessorGap,
    ActiveFilter,
  } = useSelector((state: RootState) => state.gapsRemediation);

  // Resizable Code
  const [topHeight, setTopHeight] = useState(60); // default percentage height
  let startY = 0;
  let startHeight = 0;

  const handleMouseDown = (e: any) => {
    startY = e.clientY;
    startHeight = topHeight;

    const handleMouseMove = (e: any) => {
      const deltaY = e.clientY - startY;
      const newHeight = startHeight + (deltaY / window.innerHeight) * 100;
      if (newHeight > 20 && newHeight < 80) {
        setTopHeight(newHeight);
      }
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const openSubReq = useSelector(selectOpenSubReq);

  useEffect(() => {
  
    const reqNo = selectedReqNoGap;
    const controlNo = selectedControlNoGap;
    const subControlId = selectedSubReqNoGap;
    const selectedAEInternalAssessor = selectedAEInternalAssessorGap;
    if (!reqNo || !controlNo || !subControlId || !selectedAEInternalAssessor)
      return;

    setTimeout(() => {
        setSelectedReq(reqNo);
        handleSubReqToggle(subControlId.replace("Sub-req-", ""));

        handleControlClick({ title: controlNo });
      }, 100);
    return () => {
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
    ActiveFilter,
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
                cursor: "pointer",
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
              <Box key={subReq.title}>
                <ListItem
                  component="button"
                  onClick={() =>
                    handleSubReqToggle(subReq.title.replace("Sub-req-", ""))
                  }
                >
                  <Typography variant="body2">{subReq.title}</Typography>

                  {openSubReq[subReq.title.replace("Sub-req-", "")] ? (
                    <ExpandLess />
                  ) : (
                    <ExpandMore />
                  )}
                </ListItem>

                <Collapse
                  in={openSubReq[subReq.title.replace("Sub-req-", "")]}
                  timeout="auto"
                  unmountOnExit
                >
                  <List component="div" disablePadding>
                    {subReq.controls.map((control) => (
                      <ListItem
                        component="button"
                        key={control.title}
                        sx={{ pl: 3 }}
                        onClick={() => handleControlClick(control)}
                      >
                        <Typography
                          variant="body2"
                          sx={{
                            color:
                              control.title === selectedControl?.title
                                ? "red"
                                : "inherit",
                          }}
                        >
                          {control.title}
                        </Typography>
                      </ListItem>
                    ))}
                  </List>
                </Collapse>
              </Box>
            )) ?? []}
        </div>
        <div className={style.reqControlDataContainer}>
          <div className={style.reqResizeableLayout}>
            <div className={style.leftBar}>
              <div
                className={style.contentTopSection}
                style={{ height: `${topHeight}%` }}
              >
                {selectedControl ? (
                  <pre
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <Typography className={style.customTypographyButton}>
                      {selectedControl.title.replace(/Control-/g, "")}
                    </Typography>
                    <Typography className={style.customTypography}>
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
                ) : (
                  <Typography className={style.customTypography}>
                    Select a control to view its details.
                  </Typography>
                )}
                <AssessmentTable data={header} />
              </div>
              <div className={style.dragBar} onMouseDown={handleMouseDown} />

              <Box
                className={style.expandablePanelContainer}
                style={{ height: `${100 - topHeight}%` }}
              >
                <ExpandablePanel />
              </Box>
            </div>
            <div className={style.rightDrawer1}>
              <AssessmentDrawer />
            </div>
          </div>
        </div>
      </Box>
    </Box>
  );
};

export default RequirementAssessment;
