import style from "../components/Styles/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Chip,
  Tooltip,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import { device, setSort } from "../../../redux/projectManagementSlice";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useEffect, useState } from "react";
import useAssessor from "../useAssessor";
import { GalleryThumbnails, CircleCheckBig } from "lucide-react";

import { setSelectedAvatar } from "../../../redux/DigitalAvatarSlice";
import DigitalAvatarModel from "../../digitalAvatar/components/DigitalAvatarModel";
import SortDropdown from "../../../common/component/SortDropdown";
import useAxios from "../../../api/useAxios";
import { getClientSignedGetUrl } from "../../../api/client";

const PLACEHOLDER_IMAGE =
  "https://img.icons8.com/?size=100&id=25391&format=png&color=000000";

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

  const axiosInstance = useAxios();
  const [clientLogoUrl, setClientLogoUrl] = useState<string>(PLACEHOLDER_IMAGE);

  console.log("Filtered Audit Tasks:", filteredAuditTasks);
  /** ======================
   * Fetch client logo
   ====================== */
  useEffect(() => {
    const logo = project?.clientInfo?.companyLogo;

    if (!logo) {
      setClientLogoUrl(PLACEHOLDER_IMAGE);
      return;
    }

    const fetchLogo = async () => {
      try {
        const response = await getClientSignedGetUrl(axiosInstance, logo);
        setClientLogoUrl(response.data.signedUrl);
      } catch (error) {
        console.error("Failed to fetch client logo", error);
        setClientLogoUrl(PLACEHOLDER_IMAGE);
      }
    };

    fetchLogo();
  }, []);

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

          {/* Client Logo */}
          <img
            className={style.mobileProjectLogo}
            src={clientLogoUrl ? clientLogoUrl : PLACEHOLDER_IMAGE}
            alt={project?.projectName || "Client Logo"}
            width={40}
          />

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
          <h1 className={style.PLMobileHeading}>My Projects</h1>

          <div className={style.filterClear}>
            <SelectDropdown
              title="Compliance Type"
              options={complianceOptions}
              value={complianceType}
              onChange={handleQstnrChange}
            />

            <SortDropdown
              onChange={(v) => {
                if (v === "oldest")
                  dispatch(setSort({ createDtTime: "asc" }));
                else if (v === "newest")
                  dispatch(setSort({ createDtTime: "desc" }));
                else if (v === "name_asc")
                  dispatch(setSort({ deviceRefName: "asc" }));
                else if (v === "name_desc")
                  dispatch(setSort({ deviceRefName: "desc" }));
              }}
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
                currentTab === "Completed"
                  ? style.activeTab
                  : style.inactiveTab
              }`}
              onClick={() => setCurrentTab("Completed")}
            >
              Completed
            </Button>
          </ButtonGroup>
        </div>
      </div>

      {/* Questionnaire Cards */}
      <div className={style.questionnaireContainer}>
        {filteredAuditTasks.map((qstnr: device) => (
          <Card
            className={style.questionnaireCard}
            key={qstnr.id || qstnr._id}
          >
            <CardContent className={style.cardContentWrapper}>
              <Box>
                <Typography className={style.titleText}>
                  {qstnr.deviceType}

                  <div className={style.thumbnailContainer}>
                    <Tooltip title="View Gallery" arrow placement="top">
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
                    <span className={style.CarddetailLabel}>
                      Assigned on:
                    </span>{" "}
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
                      Asset reference:
                    </span>{" "}
                    {qstnr.deviceRefName || "N/A"}
                  </Typography>
                </div>

                <Box className={style.progressSection}>
                  {qstnr.questionnaire?.isCompletedAllQuestions ? (
                    <CircleCheckBig
                      className={style.progressIcon}
                      onClick={() => {
                        handleViewQSTNR(qstnr);
                        dispatch(setSelectedAvatar("manual"));
                      }}
                    />
                  ) : (
                    <PrimaryButton
                      onClick={() => {
                        if (qstnr.questionnaire?.isCompletedAllQuestions) {
                          dispatch(
                            setSelectedAssesmentId(
                              qstnr._id ?? qstnr.id ?? ""
                            )
                          );
                          navigate(
                            "/landing/pending-evidences-assessor"
                          );
                        } else {
                          setSelectedQstnrItemforAvatar(qstnr);
                          setOpenModal(true);
                        }
                      }}
                    >
                      {qstnr.currentQuestionTracker ||
                      qstnr.questionsCompleted > 0
                        ? "Resume"
                        : "Begin"}
                    </PrimaryButton>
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

      <DigitalAvatarModel
        openModal={openModal}
        setOpenModal={setOpenModal}
        handleViewQSTNR={handleViewQSTNR}
        SelectedQstnrItemforAvatar={SelectedQstnrItemforAvatar}
      />
    </>
  );
};

export default AssessorQstnr;
