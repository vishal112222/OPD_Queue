import style from "../components/Styles/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Chip,
  Modal,
  Tooltip,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import {
  device,
  setSort,
} from "../../../redux/projectManagementSlice";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useEffect } from "react";
import useAssessor from "../useAssessor";
import { GalleryThumbnails, CircleCheckBig } from "lucide-react";

import { setSelectedAvatar } from "../../../redux/DigitalAvatarSlice";
import styles from "../../ProjectListForAEPoc/components/AEPoc.module.css";

const AssessorQstnr = () => {
  const {
    handleQstnrChange,
    complianceType,
    currentTab,
    setCurrentTab,
    project,
    handleViewQSTNR,
    auditTask,
    selectedProject,
    navigate,
    dispatch,
    setSelectedAssesmentId,
    complianceOptions,
    localSearchValueForAuditTask,
    handleSearchChangeForAuditTask,
    filteredAuditTasks,
    search,
    sort,
    openModal,
    setOpenModal,
    SelectedQstnrItemforAvatar,
    setSelectedQstnrItemforAvatar,
  } = useAssessor();
 
  useEffect(() => {
    auditTask();
  }, [complianceType, search, sort]);

  return (
    <>
      <div className={style.container}>
        <div className={style.PLHeader}>
          <div>
            <h1 className={style.PLHeading}>{project?.projectName}</h1>
          </div>
          <div className={style.PLSearch}>
            <SearchBar
              placeholder="Search Assessments"
              value={localSearchValueForAuditTask}
              onChange={handleSearchChangeForAuditTask}
            />
          </div>
        </div>
        {/* Header Section */}
        <div className={style.headerQstnr}>
          <div className={style.filterClear}>
            <SelectDropdown
              title="Compliance Type"
              options={complianceOptions}
              value={complianceType}
              onChange={handleQstnrChange}
            />

            <SelectDropdown
              value={""}
              title="Sort"
              onChange={(e) => {
                const v = e.target.value;
                if (v === "oldest") dispatch(setSort({ createDtTime: "asc" }));
                else if (v === "newest")
                  dispatch(setSort({ createDtTime: "desc" }));
                else if (v === "name_asc")
                  dispatch(setSort({ deviceRefName: "asc" }));
                else if (v === "name_desc")
                  dispatch(setSort({ deviceRefName: "desc" }));
              }}
              
              options={[
                { label: "↑ Oldest First", value: "oldest" },
                { label: "↓ Newest First", value: "newest" },
                { label: "A → Z (Project Name)", value: "name_asc" },
                { label: "Z → A (Project Name)", value: "name_desc" },
              ]}
            />
          </div>

          <ButtonGroup className={style.tabGroup}>
            <Button
              className={`${style.tabButton} ${
                currentTab === "In Progress"
                  ? style.activeTab
                  : style.inactiveTab
              }`}
              onClick={() => setCurrentTab("In Progress")}
            >
              In Progress
            </Button>
            <Button
              className={`${style.tabButton} ${
                currentTab === "Completed" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setCurrentTab("Completed")}
            >
              Completed
            </Button>
          </ButtonGroup>
        </div>
      </div>
      <div className={style.questionnaireContainer}>
        {filteredAuditTasks?.map((qstnr: device) => (
          <Card className={style.questionnaireCard} key={qstnr.id || qstnr._id}>
            <CardContent className={style.cardContentWrapper}>
              <Box>
                <Typography className={style.titleText}>
                  {qstnr?.deviceRefName}
                  <div className={style.thumbnailContainer}>
                    <Tooltip
                      title="View Gallery"
                      arrow
                      placement="top"
                      enterDelay={300}
                    >
                      <div>
                        <GalleryThumbnails
                          size={18}
                          onClick={() => {
                            dispatch(
                              setSelectedAssesmentId(
                                qstnr._id ?? qstnr.id ?? ""
                              )
                            );
                            navigate("/landing/evidence-gallery");
                          }}
                        />
                      </div>
                    </Tooltip>

                    <Chip
                      label={selectedProject?.currentAuditStage}
                      className={style.statusChip}
                      size="small"
                    />
                  </div>
                </Typography>
              </Box>
              <div>
                <div className={style.assignmentSection}>
                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>Assigned on: </span>
                    {qstnr.createDtTime
                      ? new Date(qstnr.createDtTime).toLocaleDateString(
                          "en-GB",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "N/A"}
                  </Typography>
                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>
                      Asset reference:{" "}
                    </span>
                    {qstnr.deviceType || "N/A"}
                  </Typography>
                </div>
                <Box className={style.progressSection}>
                  {qstnr.hasAllUserResponses ? (
                    <CircleCheckBig
                      className={style.progressIcon}
                      onClick={() => {
                        handleViewQSTNR(qstnr);
                        dispatch(setSelectedAvatar("manual"));
                      }}
                    />
                  ) : (
                    <PrimaryButton
                      children={
                        qstnr.currentQuestionTracker ||
                        qstnr.questionsCompleted > 0
                          ? "Resume"
                          : "Begin"
                      }
                      onClick={() => {
                        if (qstnr.hasAllUserResponses) {
                          dispatch(
                            setSelectedAssesmentId(qstnr._id ?? qstnr.id ?? "")
                          );
                          navigate("/landing/pending-evidences-assessor");
                        } else {
                          setSelectedQstnrItemforAvatar(qstnr); 
                          setOpenModal(true); 
                        }
                      }}
                    />
                  )}
                </Box>
              </div>
            </CardContent>
          </Card>
        ))}
        {filteredAuditTasks.length === 0 && (
          <Typography variant="body1" className={style.noProjects}>
            No {currentTab.toLowerCase()} assessments found.
          </Typography>
        )}
      </div>

      <div className={styles.modalMainConatainer}>
        <Modal open={openModal} onClose={() => setOpenModal(false)}>
          <div className={styles.modalCenterWrapper}>
            <div className={styles.modalContainer}>
              <h2 className={styles.modalTitle}>
                How do you want to attempt the assessment?
              </h2>

              <div className={styles.modalButtons}>
                <PrimaryButton
                  onClick={() => {
                    setOpenModal(false);
                    dispatch(setSelectedAvatar("manual"));
                    handleViewQSTNR(SelectedQstnrItemforAvatar!);
                  }}
                >
                  Manual
                </PrimaryButton>

                <PrimaryButton
                  onClick={() => {
                    setOpenModal(false);
                    dispatch(setSelectedAvatar("avatar"));
                    handleViewQSTNR(SelectedQstnrItemforAvatar!);
                  }}
                >
                  Avatar
                </PrimaryButton>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
};

export default AssessorQstnr;
