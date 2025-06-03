import style from "../components/Assessor.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import {
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  FormControl,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import { device, scopingQSTRNR } from "../../../redux/projectManagementSlice";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { useEffect, useState } from "react";
import { fetchAudittask } from "../../../api/project";
import useAxios from "../../../api/useAxios";
import useAssessor from "../useAssessor";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
const AssessorQstnr = () => {
  const axiosInstance = useAxios();
  const {
    handleQstnrChange,
    complianceType,
    currentTab,
    setCurrentTab,
    project,
    handleViewQSTNR,
  } = useAssessor();

  const loginUser = useSelector((state: RootState) => state.login.user);
  const [auditTasks, setAuditTasks] = useState([])
  const auditTask = async () => {
    console.log("Audit Task before response ------->");
    const response = await fetchAudittask(
      axiosInstance,
      project?.id as string,
      loginUser?.email as string
    );
    setAuditTasks(response);
    console.log("Audit Task Response:", response);
  };
  useEffect(() => {
    console.log("test -------> 1");
    auditTask();
    console.log("test -------> 2");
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
          </FormControl>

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
        {auditTasks?.map((qstnr:device) => (
          <Card className={style.questionnaireCard}>
            <CardContent className={style.cardContentWrapper}>
              <Typography className={style.titleText}>{qstnr?.deviceRefName}</Typography>
              <div className={style.assignmentSection}>
                <Typography className={style.assignmentInfo}>
                  Assigned On:{" "}
                  {qstnr.createDtTime
                    ? new Date(qstnr.createDtTime).toLocaleDateString()
                    : "N/A"}
                </Typography>

                <Box className={style.progressSection}>
                  <Box className={style.progressBarWrapper}>
                    <Box className={style.progressBar}>
                      <Box className={style.progressFill}></Box>
                    </Box>
                    <Typography className={style.percentageText}>0%</Typography>
                  </Box>

                  <PrimaryButton
                    children="Begin"
                    onClick={() => handleViewQSTNR(qstnr.questionair as scopingQSTRNR)}
                  />
                </Box>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};

export default AssessorQstnr;
