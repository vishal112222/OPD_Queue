import style from "./Styles/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import { Box, Card, CardContent, Chip, Typography } from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import SortDropdown from "../../../common/component/SortDropdown";

import { useEffect, useState } from "react";
import useAssessor, { AssessorGap } from "../useAssessor";
import { setSort } from "../../../redux/projectManagementSlice";

import useAxios from "../../../api/useAxios";
import { getClientSignedGetUrl } from "../../../api/client";

const PLACEHOLDER_IMAGE =
  "https://img.icons8.com/?size=100&id=25391&format=png&color=000000";

const AssessorGaps = () => {
  const {
    project,
    AssessorGaps: fetchAssessorGaps,
    assessorGaps,
    selectedProject,
    navigate,
    dispatch,
    setSelectedAssesmentId,
    searchTerm,
    handleSearchChange,
    gapStatusFilter,
    handleGapStatusChange,
    filteredAssessorGaps,
    sort,
    gapsStatus,
    fetchAssessorGapsStatus,
  } = useAssessor();

  const axiosInstance = useAxios();
  const [clientLogoUrl, setClientLogoUrl] = useState<string>(PLACEHOLDER_IMAGE);

  /* -------------------- Fetch gaps -------------------- */
  useEffect(() => {
    fetchAssessorGaps();
  }, [sort]);

  useEffect(() => {
    fetchAssessorGapsStatus();
  }, []);

  /* -------------------- Client logo -------------------- */
  useEffect(() => {
    const logoKey = project?.clientInfo?.companyLogo;

    if (!logoKey) {
      setClientLogoUrl(PLACEHOLDER_IMAGE);
      return;
    }

    const fetchLogo = async () => {
      try {
        const response = await getClientSignedGetUrl(axiosInstance, logoKey);
        setClientLogoUrl(response.data.signedUrl);
      } catch (error) {
        console.error("Failed to fetch client logo", error);
        setClientLogoUrl(PLACEHOLDER_IMAGE);
      }
    };

    fetchLogo();
  }, []);

  return (
    <>
      {/* ---------------- Header ---------------- */}
      <div className={style.container}>
        <div className={style.auditHeader}>
          <div className={style.auditHeaderLeft}>
            <div className={style.auditLogoWrapper}>
              <img
                src={clientLogoUrl}
                alt={project?.projectName || "Client Logo"}
                className={style.auditLogo}
              />
            </div>

            <div className={style.auditHeaderInfo}>
              <h1 className={style.auditTitle}>{project?.projectName}</h1>
              <p className={style.auditSubtitle}>
                {project?.description ||
                  "This audit is designed to define the scope of the payment security audit."}
              </p>
            </div>

            <SearchBar
              placeholder="Search Asset"
              value={searchTerm}
              onChange={(event) => handleSearchChange(event.target.value)}
              className={style.searchTermAssesstMobile}
            />
          </div>
        </div>

        {/* ---------------- Filters ---------------- */}
        <div className={style.header}>
          <SearchBar
            placeholder="Search Asset"
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            className={style.searchTermAssesst}
          />

          <SelectDropdown
            title="Assest Status"
            options={gapsStatus}
            value={gapStatusFilter}
            onChange={(event) =>
              handleGapStatusChange(event.target.value as string)
            }
          />

          <div className={style.spacer} />

          <SortDropdown
            onChange={(v) => {
              if (v === "oldest") dispatch(setSort({ createDtTime: "asc" }));
              else if (v === "newest")
                dispatch(setSort({ createDtTime: "desc" }));
              else if (v === "name_asc")
                dispatch(setSort({ deviceRef: "asc" }));
              else if (v === "name_desc")
                dispatch(setSort({ deviceRef: "desc" }));
            }}
          />
        </div>
      </div>

      {/* ---------------- Cards ---------------- */}
      <div className={style.questionnaireContainer}>
        {filteredAssessorGaps?.map((gap: AssessorGap) => (
          <Card className={style.questionnaireCard} key={gap.assessmentId}>
            <CardContent className={style.cardContentWrapper}>
              <Box>
                <Typography className={style.titleText}>
                  {gap.deviceRef || "N/A"}
                  <div className={style.thumbnailContainer}>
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
                      Reference Name:
                    </span>{" "}
                    {gap.deviceRef || "N/A"}
                  </Typography>

                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>
                      Asset Category:
                    </span>{" "}
                    {gap.deviceType || "N/A"}
                  </Typography>

                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>
                      Gap Identified:
                    </span>{" "}
                    {gap.identifiedGaps?.length || 0}
                  </Typography>
                </div>

                <Box className={style.progressSection}>
                  <PrimaryButton
                    children="Begin"
                    onClick={() => {
                      dispatch(setSelectedAssesmentId(gap.assessmentId ?? ""));
                      navigate("/landing/AsssessorRevise");
                    }}
                  />
                </Box>
              </div>
            </CardContent>
          </Card>
        ))}

        {/* ---------------- Empty State ---------------- */}
        {filteredAssessorGaps?.length === 0 && assessorGaps?.length > 0 && (
          <Box sx={{ textAlign: "center", py: 4 }}>
            <Typography variant="body1" className={style.noProjects}>
              No gaps found matching your search criteria
            </Typography>
          </Box>
        )}
      </div>
    </>
  );
};

export default AssessorGaps;
