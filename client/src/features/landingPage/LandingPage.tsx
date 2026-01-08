import React from "react";
import { Routes, Route } from "react-router-dom";
import styles from "./styles/LandingPage.module.css";
import LPHeader from "./LPHeader";
import LPSideMenuBar from "./LPSideMenuBar";
import LPMainAreaContainer from "./LPMainAreaContainer";
import UserManagement from "../userManagement/UserManagement";
import ClientManagement from "../clientManagement/ClientManagement";
import QstnrAdmin from "../QuestionnaireAdmin/QstnrAdmin/QstnrAdmin";
import BuildQstnr from "../QuestionnaireAdmin/BuildQstnr/BuildQstnr";
import QstnPreview from "../QuestionnaireAdmin/BuildQstnr/components/QstnPreview";
import PLQSA from "../ProjectListForQSA/PLQSA";
import AuditProject from "../AuditProjectFlow/AuditProject";
import ProjectManagement from "../projectManagement/ProjectManagement";
import CreateNewProject from "../projectManagement/components/CreateNewProject";
import DigitalAvatar from "../digitalAvatar/digitalAvatar";
import AEInternalAssessorsList from "../AuditProjectFlow/components/AEInternalAssessorsList";
import ProjectListForAEPoc from "../ProjectListForAEPoc/ProjectListForAEPoc";
import AEPocQstnr from "../ProjectListForAEPoc/components/AEPocQstnr";
import ProjectListForAssessor from "../ProjectLIstForAssessor/ProjectListForAssessor";
import AssessorQstnr from "../ProjectLIstForAssessor/components/AssessorQstnr";
import GapManagementComponent from "../AuditProjectFlow/phases/GapAndRemediation/components/GapManagementComponent";
import AssessmentView from "../AuditProjectFlow/phases/Assessment/AssessmentView";
import PendingEvidences from "../ProjectLIstForAssessor/components/PendingEvidences";
import EvidencesGallery from "../ProjectLIstForAssessor/components/EvidencesGallery";
import AssessorGaps from "../ProjectLIstForAssessor/components/AssessorGaps";
import AsssessorRevise from "../ProjectLIstForAssessor/components/AsssessorRevise";
import EvidenceResolutionContainer from "../ProjectLIstForAssessor/components/EvidenceResolutionContainer";
import AssessmentEvidenceTracker from "../AuditProjectFlow/phases/Assessment/components/AssessmentEvidenceTracker";
import DashboardRoute from "./DashboardRoute";
import AEInternalAssessor from "../ProjectListForAEPoc/components/AEInternalAssessor";
import AEPocAssessmentView from "../ProjectListForAEPoc/assessment/AEPocAssessmentView";
import ProtectedRoute from "../../common/component/ProtectedRoute";

const LandingPage: React.FC = () => {
  return (
    <div className={styles.container}>
      <LPHeader />
      <div className={styles.mainContent}>
        <LPSideMenuBar />
        <div className={styles.mainArea}>
          <Routes>
            <Route path="/" element={<LPMainAreaContainer />} />
            <Route index element={<DashboardRoute />} />

            {/* Route for SuperAdmin and Admin */}
            <Route
              element={
                <ProtectedRoute allowedRoles={["SuperAdmin", "Admin"]} />
              }
            >
              <Route path="/users" element={<UserManagement />} />
            </Route>

            {/* Route for Admin */}
            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
              <Route path="/questionnaire" element={<QstnrAdmin />} />
              <Route path="/clients" element={<ClientManagement />} />
              <Route path="/add-question" element={<BuildQstnr />} />
              <Route
                path="/project-management"
                element={<ProjectManagement />}
              />
              <Route path="/createNewProject" element={<CreateNewProject />} />
            </Route>

            {/* Route for QSA and Admin */}
            <Route element={<ProtectedRoute allowedRoles={["QSA", "Admin"]} />}>
              <Route path="/qstn-preview" element={<QstnPreview />} />
            </Route>

            {/* Route for QSA */}
            <Route element={<ProtectedRoute allowedRoles={["QSA"]} />}>
              <Route path="/ProjectView/*" element={<AuditProject />} />
              <Route path="/projects" element={<PLQSA />} />
              <Route
                path="/AssessmentEvidencetracker"
                element={<AssessmentEvidenceTracker />}
              />
              <Route
                path="/gap-remediation"
                element={<GapManagementComponent />}
              />
              <Route path="/assessment" element={<AssessmentView />} />
              <Route path="/aelist" element={<AEInternalAssessorsList />} />
            </Route>

            {/*Route for QA */}
            <Route element={<ProtectedRoute allowedRoles={["QA"]} />}></Route>
            <Route
              element={
                <ProtectedRoute allowedRoles={["AE Internal Assessor", "AE POC"]} />
              }
            >
              <Route path="/digital-avatar" element={<DigitalAvatar />} />
              <Route path="/evidence-gallery" element={<EvidencesGallery />} />
              <Route path="/pending-evidences" element={<PendingEvidences />} />
            </Route>

            {/* Route for AELeadership */}
            <Route
              element={<ProtectedRoute allowedRoles={["AE Leadership"]} />}
            ></Route>

            {/* Route for AEpoc */}
            <Route element={<ProtectedRoute allowedRoles={["AE POC"]} />}>
              <Route path="/project-aepoc" element={<ProjectListForAEPoc />} />
              <Route
                path="/project-aepoc/aeia"
                element={<AEInternalAssessor />}
              />
              <Route path="/aepoc-qstnr" element={<AEPocQstnr />} />
              <Route
                path="/aepoc-assessment-view"
                element={<AEPocAssessmentView />}
              />
            </Route>

            {/* Route for AEStakeholder */}
            <Route
              element={<ProtectedRoute allowedRoles={["AE Internal Assessor"]} />}
            >
              <Route path="/AsssessorRevise" element={<AsssessorRevise />} />
              <Route
                path="/Asssessor-log-Revise"
                element={<EvidenceResolutionContainer />}
              />
              <Route path="/assessor-qstnr" element={<AssessorQstnr />} />
              <Route path="/assessor-gaps" element={<AssessorGaps />} />
              <Route
                path="/project-assessor"
                element={<ProjectListForAssessor />}
              />
            </Route>
            <Route
              element={
                <ProtectedRoute
                  allowedRoles={[
                    "AE Internal Assessor",
                    "AE POC",
                    "QA",
                    "QSA",
                    "Admin",
                    "SuperAdmin",
                    "AE Leadership",
                  ]}
                />
              }
            >
              <Route path="/dashboard" element={<DashboardRoute />} />
            </Route>
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
