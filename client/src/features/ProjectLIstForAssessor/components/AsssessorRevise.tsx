import { useEffect } from "react";
import useAssessor, { ReviseQstnObject } from "../useAssessor";
import { Card, CardContent, Typography } from "@mui/material";
import styles from "../components/Styles/Assessor.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { setSelectedReviseQstnId } from "../../../redux/projectManagementSlice";
import { ChevronLeft } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";
const AsssessorRevise = () => {
  const { reviseQstn, navigate, fetchRevise, dispatch } = useAssessor();
  const reviseQstnObject = useSelector(
    (state: RootState) => state.gapsRemediation.reviseQstnObject
  ) as ReviseQstnObject;

  console.log("reviseQstn", reviseQstn, reviseQstnObject);
  useEffect(() => {
    fetchRevise();
  }, []);
  return (
    <>
      <Typography
        variant="h4"
        className={styles.myRemediation}
        onClick={() => navigate("/landing/assessor-gaps")}
      >
        <ChevronLeft /> My Remediation
      </Typography>
      <Typography variant="h3" className={styles.myRevision}>
        {reviseQstnObject.deviceRef}
      </Typography>
      <p  className={styles.myRevisionDescription}>
      <span className={styles.spanMyRevisionDescription}>  Reference Name:</span> {reviseQstnObject.deviceRef}
      </p>

      <div className={styles.revisionCardContainer}>
        {reviseQstn?.map((question) => (
          <Card
            className={styles.revisionCard}
            elevation={1}
            key={question._id}
          >
            <CardContent className={styles.revisionCardContent}>
              <div className={styles.revisionCardHeader}>
                <Typography
                  variant="body1"
                  className={styles.revisionCardTitle}
                >
                  {question.text}
                </Typography>
              </div>
              <div className={styles.revisionCardMeta}>
                <p
                  className={styles.revisionCardDescription}                  
                >
                  Submitted anti-malware evidence is incomplete. Please provide
                  a screenshot showing protection status, last update, and
                  recent scan results.
                </p>
              </div>
              <div className={styles.revisionCardActions}>
                <PrimaryButton
                  onClick={() => {
                    dispatch(setSelectedReviseQstnId(question._id));
                    navigate(`/landing/Asssessor-log-Revise`);
                  }}
                  children="Revise"
                  className={styles.revisionCardButton}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
};

export default AsssessorRevise;
