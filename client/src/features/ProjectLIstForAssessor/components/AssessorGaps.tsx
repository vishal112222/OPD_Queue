import style from "../components/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import {
  Box,
  Card,
  CardContent,
  Chip,
  FormControl,
  Tooltip,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import { device } from "../../../redux/projectManagementSlice";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useEffect } from "react";
import useAssessor from "../useAssessor";
import { GalleryThumbnails, CircleCheckBig } from "lucide-react";
const AssessorGaps = () => {
  const {
    handleQstnrChange,
    complianceType,
    project,
    handleViewQSTNR,
    AssessorGaps,
    assessorGaps,
    selectedProject,
    navigate,
    dispatch,
    setSelectedAssesmentId,
  } = useAssessor();
  useEffect(() => {
    AssessorGaps();
  }, []);

  return (
    <>
      <div className={style.container}>
        <div className={style.PLHeader}>
          <div>
            <h1 className={style.PLHeading}>{project?.projectName}</h1>
          </div>
          <div className={style.PLSearch}>
            <SearchBar value="search" onChange={() => {}} />
          </div>
        </div>
        {/* Header Section */}
        <div className={style.header}>
          <FormControl className={style.dropdown}>
            <SelectDropdown
              title="Compliance Type"
              options={[
                { value: "PCIDSS", label: "PCI DSS" },
                { value: "ISO27001", label: "ISO 27001" },
                { value: "SOC2", label: "SOC 2" },
                { value: "HIPAA", label: "HIPAA" },
                { value: "GDPR", label: "GDPR" },
              ]}
              value={complianceType}
              onChange={handleQstnrChange}
            />
            <SelectDropdown
              title="Compliance Type"
              options={[
                { value: "PCIDSS", label: "PCI DSS" },
                { value: "ISO27001", label: "ISO 27001" },
                { value: "SOC2", label: "SOC 2" },
                { value: "HIPAA", label: "HIPAA" },
                { value: "GDPR", label: "GDPR" },
              ]}
              value={complianceType}
              onChange={handleQstnrChange}
            />
          </FormControl>

        </div>
      </div>
      <div className={style.questionnaireContainer}>
        {assessorGaps?.map((qstnr: device) => (
          <Card className={style.questionnaireCard} key={qstnr.id || qstnr._id}>
            <CardContent className={style.cardContentWrapper}>
              <Box>
                <Typography className={style.titleText}>
                  {qstnr?.deviceRef ? qstnr?.deviceRef : "N/A"}
                  <div className={style.thumbnailContainer}>
                    <Tooltip
                      title="View Gallery"
                      arrow
                      placement="top"
                      enterDelay={300}
                    >
                      <div>
                        <GalleryThumbnails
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
              <div className={style.assignmentSection}>
                <Typography className={style.assignmentInfo}>
                  Assigned On:{" "}
                  {qstnr.createDtTime
                    ? new Date(qstnr.createDtTime).toLocaleDateString()
                    : "N/A"}
                </Typography>
                <Typography className={style.assignmentInfo}>
                  Device Id: {qstnr.id || qstnr._id || "N/A"}
                </Typography>
                <Typography className={style.assignmentInfo}>
                  Total Gaps: {qstnr?.identifiedGaps?.length || "N/A"}
                </Typography>
                <Box className={style.progressSection}>
                  {qstnr.hasAllUserResponses ? (
                    <CircleCheckBig className={style.progressIcon} />
                  ) : (
                    <PrimaryButton
                      children={"Begin"}
                      onClick={() =>
                        qstnr.hasAllUserResponses
                          ? (() => {
                              dispatch(
                                setSelectedAssesmentId(
                                  qstnr._id ?? qstnr.id ?? ""
                                )
                              );
                              navigate("/landing/pending-evidences-assessor");
                            })()
                          : handleViewQSTNR(qstnr)
                      }
                    />
                  )}
                </Box>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};

export default AssessorGaps;
