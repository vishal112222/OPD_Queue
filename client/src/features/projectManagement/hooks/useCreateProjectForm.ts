import { useState } from "react";
// import axios from "axios";

export interface ProjectFormData {
  projectName: string;
  projectDescription: string;
  clientName: string;
  dba: string;
  website: string;
  pocName: string;
  contactNumber: number;
  email: string;
  isSameEntity: boolean;
  aeName: string;
  aeDba: string;
  aeWebsite: string;
  aePOC: string;
  aeContactNumber: number;
  aeEmail: string;
  auditTeamQSA: string;
  auditTeamQA: string;
  scopingQuestionnaire: string;
}


export const useCreateProjectForm = ():{
  activeStep: number;
  goToStep:(step:number) =>void;

} => {
  const [activeStep, setActiveStep] = useState(0);

  const goToStep = (step: number) => {
    if (step >= 0 && step <= 4) setActiveStep(step);
  };

  return { activeStep, goToStep };
};
