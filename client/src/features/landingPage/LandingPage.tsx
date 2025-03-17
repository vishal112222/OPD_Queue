import React from "react";
import { Routes, Route } from "react-router-dom";
import styles from "./styles/LandingPage.module.css";
import LPHeader from "./LPHeader";
import LPSideMenuBar from "./LPSideMenuBar";
import LPMainAreaContainer from "./LPMainAreaContainer";
import Dashboard from "./Dashboard"; 
import UserManagement from "../userManagement/UserManagement";
import ClientManagement from "../clientManagement/ClientManagement";
// import ProjectManagement from "../projectManagement/ProjectManagement";

const LandingPage: React.FC = () => {
  return (
    <div className={styles.container}>
      <LPHeader />
      <div className={styles.mainContent}>
        <LPSideMenuBar />
        <div className={styles.mainArea}>
          <Routes>
            <Route path="/" element={<LPMainAreaContainer />}>
              <Route index element={<Dashboard />} />
              <Route path='/users' element={<UserManagement />} />
              <Route path='/clients' element={<ClientManagement />} />
              {/* <Route path='/projectManagement' element={<ProjectManagement />} /> */}
            </Route>
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
