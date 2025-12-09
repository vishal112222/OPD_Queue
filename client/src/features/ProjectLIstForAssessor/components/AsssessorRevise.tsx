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

  console.log("reviseQstn", reviseQstn);
  console.log("reviseQstnObject", reviseQstnObject);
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
      <p className={styles.myRevisionDescription}>
        <span className={styles.spanMyRevisionDescription}>
          {" "}
          Reference Name:
        </span>{" "}
        {reviseQstnObject.deviceRef}
      </p>

      <div className={styles.revisionCardContainer}>
        {reviseQstnObject?.identifiedGaps?.map((gaps) => {

          return (
            <Card
              className={styles.revisionCard}
              elevation={1}
              key={gaps.gapId}
            >
              <CardContent className={styles.revisionCardContent}>
                {/* HEADER */}
                <div className={styles.revisionCardHeader}>
                  <Typography
                    variant="body1"
                    className={styles.revisionCardTitle}
                  >
                    {gaps.gapDesc}
                  </Typography>
                </div>

                {/* DESCRIPTION */}
                <div className={styles.revisionCardMeta}>
                  <p className={styles.revisionCardDescription}>
                    Submitted evidence is incomplete. Please provide a
                    screenshot showing protection status, last update, and
                    recent scan results.
                  </p>
                </div>

                {/* ACTION BUTTON */}
                <div className={styles.revisionCardActions}>
                  <PrimaryButton
                    onClick={() => {
                      
                      dispatch(setSelectedReviseQstnId(gaps.gapId));
                      navigate("/landing/Asssessor-log-Revise");
                    }}
                    className={styles.revisionCardButton}
                  >
                    Revise
                  </PrimaryButton>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </>
  );
};

export default AsssessorRevise;
