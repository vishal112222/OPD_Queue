import style from "./Styles/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import {
  Box,
  Card,
  CardContent,
  Chip,
  // FormControl,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";

import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useEffect } from "react";
import useAssessor, {
  AssessorGap,
  AssessorIdentifiedGap,
} from "../useAssessor";
import { setSort } from "../../../redux/projectManagementSlice";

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
    // deviceTypeFilter,
    // handleDeviceTypeChange,
    gapStatusFilter,
    handleGapStatusChange,
    filteredAssessorGaps,
    sort,
  } = useAssessor();
  useEffect(() => {
    fetchAssessorGaps();
  }, [sort]);

  // Get unique device types for filter dropdown
  // const getUniqueDeviceTypes = () => {
  //   const deviceTypes = assessorGaps
  //     .map((gap: AssessorGap) => gap.deviceType)
  //     .filter(Boolean);
  //   return [...new Set(deviceTypes)].map((type) => ({
  //     value: type,
  //     label: type,
  //   }));
  // };

  // Get unique gap statuses for filter dropdown
  const getUniqueGapStatuses = () => {
    const statuses: string[] = [];
    assessorGaps.forEach((gap: AssessorGap) => {
      gap.identifiedGaps?.forEach((identifiedGap: AssessorIdentifiedGap) => {
        if (identifiedGap.status && !statuses.includes(identifiedGap.status)) {
          statuses.push(identifiedGap.status);
        }
      });
    });
    return statuses.map((status) => ({ value: status, label: status }));
  };

  return (
    <>
      <div className={style.container}>
        <div className={style.auditHeader}>
          <div className={style.auditHeaderLeft}>
            <div className={style.auditLogoWrapper}>
              <img
                src="https://via.placeholder.com/40"
                alt="Company Logo"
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
          </div>
        </div>

        <div className={style.header}>
          <SearchBar
            placeholder="Search Asset"
            value={searchTerm}
            onChange={(event) => handleSearchChange(event.target.value)}
            className={style.searchTermAssesst}
          />
          {/* <SelectDropdown
              title="Device Type"
              options={getUniqueDeviceTypes()}
              value={deviceTypeFilter}
              onChange={(event) =>
                handleDeviceTypeChange(event.target.value as string)
              }
            /> */}
          <SelectDropdown
            title="Gap Status"
            options={getUniqueGapStatuses()}
            value={gapStatusFilter}
            onChange={(event) =>
              handleGapStatusChange(event.target.value as string)
            }
          />
          <div className={style.spacer} />
          <SelectDropdown
            value={""}
            title="Sort"
            onChange={(e) => {
              const v = e.target.value;
              if (v === "oldest") dispatch(setSort({ createDtTime: "asc" }));
              else if (v === "newest")
                dispatch(setSort({ createDtTime: "desc" }));
              else if (v === "name_asc")
                dispatch(setSort({ deviceRef: "asc" }));
              else if (v === "name_desc")
                dispatch(setSort({ deviceRef: "desc" }));
            }}
            options={[
              { label: "↑ Oldest First", value: "oldest" },
              { label: "↓ Newest First", value: "newest" },
              { label: "A → Z (deviceRef Name)", value: "name_asc" },
              { label: "Z → A (deviceRef Name)", value: "name_desc" },
            ]}
          />
            </div>
        </div>
    

      <div className={style.questionnaireContainer}>
        {filteredAssessorGaps?.map((gap: AssessorGap) => (
          <Card className={style.questionnaireCard} key={gap.assessmentId}>
            <CardContent className={style.cardContentWrapper}>
              {/* TITLE + STATUS CHIP (matched with audit tasks UI) */}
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

              {/* DETAILS SECTION */}
              <div>
                <div className={style.assignmentSection}>
                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>
                      Reference Name:{" "}
                    </span>
                    {gap.deviceRef || "N/A"}
                  </Typography>

                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>
                      Asset Category:{" "}
                    </span>
                    {gap.deviceType || "N/A"}
                  </Typography>

                  <Typography className={style.assignmentInfo}>
                    <span className={style.CarddetailLabel}>
                      Gap Identified:{" "}
                    </span>
                    {gap.identifiedGaps?.length || 0}
                  </Typography>
                </div>

                {/* BUTTON SECTION */}
                <Box className={style.progressSection}>
                  <PrimaryButton
                    children={"Begin"}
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

        {/* Empty state */}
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
