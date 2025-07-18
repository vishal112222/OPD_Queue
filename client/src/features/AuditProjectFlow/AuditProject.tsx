import React from "react";
import useProjectView from "./hooks/useAuditProject";
import PhaseContainer from "./components/PhaseContainer";
import AuditProjectHeader from "./components/AuditProjectHeader";
import AEInternalAssessorsList from "./components/AEInternalAssessorsList";
import { Route, Routes } from "react-router-dom";

const AuditProject: React.FC = () => {
  const { project } = useProjectView();
  if (!project) {
    return <div>No project selected</div>;
  }

  return (
    <>
      <AuditProjectHeader />
      <Routes>
        <Route index element={<PhaseContainer />} />
        <Route path="aelist" element={<AEInternalAssessorsList />} />
      </Routes>
    </>
  );
};

export default AuditProject;
