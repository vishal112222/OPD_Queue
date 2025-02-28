import React from "react";
import useProjectView from "./hooks/useProjectView";
import Breadcrumbs from "./components/PhaseBreadcrumbs";
import PhaseView from "./PhaseView";
import PVHeader from "./PVHeader";

const ProjectView: React.FC = () => {
  const { project } = useProjectView();

  if (!project) {
    return <div>No project selected</div>;
  }

  return (
    <>
      <PVHeader />
      <Breadcrumbs />
      <PhaseView />
    </>
  );
};

export default ProjectView;
