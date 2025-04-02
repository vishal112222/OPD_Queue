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

export const useCreateProjectForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState<ProjectFormData>({
    projectName: "",
    projectDescription: "",
    clientName: "",
    dba: "",
    website: "",
    pocName: "",
    contactNumber: 0,
    email: "",
    aeName: "",
    aeDba: "",
    aeWebsite: "",
    aePOC: "",
    aeContactNumber: 0,
    aeEmail: "",
    isSameEntity: false,
    auditTeamQSA: "",
    auditTeamQA: "",
    scopingQuestionnaire: "",
  });

  const nextStep = () => {
    if (activeStep < 4) setActiveStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (activeStep > 0) setActiveStep((prev) => prev - 1);
  };

  const handleChange = (
    field: keyof ProjectFormData,
    value: string | boolean | number
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const submitForm = async () => {
    try {
      // const response = await axios.post("/api/projects", formData);
      console.log("Project created successfully:", formData);
    } catch (error) {
      console.error("Error submitting project:", error);
    }
  };

  return { activeStep, formData, handleChange, nextStep, prevStep, submitForm };
};
