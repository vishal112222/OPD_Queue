// import React from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

// import DashboardSuperAdmin from "./roles/DashboardSuperAdmin";
// import DashboardAdmin from "./roles/DashboardAdmin";
// import DashboardQA from "./roles/DashboardQA";
import Dashboard from "../AELeadership/Dashboard";
import DashboardQSA from "../QSADashboard/DashboardQSA";
// import DashboardAEPoC from "./roles/DashboardAEPoC";
import DashboardAEPoC from "../AEPocDashboard/Dashboard";
import UserManagement from "../userManagement/UserManagement";
import ProjectManagement from "../projectManagement/ProjectManagement";
import ProjectListForAssessor from "../ProjectLIstForAssessor/ProjectListForAssessor";
// import DashboardAEStakeholder from "./roles/DashboardAEStakeholder";

const DashboardRouter = () => {
  const user = useSelector((state: RootState) => state.login.user);

  if (!user) return <div>Loading...</div>;

  const dashboardMap: Record<string, JSX.Element> = {
    // DashboardSuperAdmin: <DashboardSuperAdmin />,
    // DashboardAdmin: <DashboardAdmin />,
    QSA: <DashboardQSA />,
    Admin: <ProjectManagement />,
    SuperAdmin: <UserManagement />,
    // DashboardQA: <DashboardQA />,
    "AE Leadership": <Dashboard />,
    "AE POC": <DashboardAEPoC />,
    "AE Internal Assessor": <ProjectListForAssessor />,
    // DashboardAEStakeholder: <DashboardAEStakeholder />,
  };

  const dashboardPermission = user.roles?.find((role) =>
    role.startsWith("")
  );

  const DashboardComponent = dashboardMap[dashboardPermission || ""];
  return DashboardComponent || <div>No Dashboard Found</div>;
};

export default DashboardRouter;
