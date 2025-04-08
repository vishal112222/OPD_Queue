import React from "react";
import useProjectView from "./hooks/useAuditProject";
import PhaseContainer from "./components/PhaseContainer";
import AuditProjectHeader from "./components/AuditProjectHeader";

const AuditProject: React.FC = () => {
  const { project } = useProjectView();
console.log("This is the project", project);
  if (!project) {
    return <div>No project selected</div>;
  }

  return (
    <>
      <AuditProjectHeader />
      <PhaseContainer />
    </>
  );
};

export default AuditProject;
