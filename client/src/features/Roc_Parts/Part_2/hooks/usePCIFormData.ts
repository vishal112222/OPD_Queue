// hooks/usePCIFormData.ts
import { useState, useEffect } from "react";
import { evidence, ControlAnswer, MergedPCIDSSData, ReportingInstruction } from "../types";
import { AppendixPayload, createAppendixA } from "../../../../api/partOne";
import { RootState, useAppSelector } from "../../../../redux/store";
import useAxios from "../../../../api/useAxios";
import { useDispatch } from "react-redux";
import { markAsClean, markAsDirty } from "../../../../redux/rocSlice";

// Export FormData type for use in other files
export type FormData = ControlAnswer;

export interface SnackbarState {
  open: boolean;
  message: string;
  type: "success" | "error" | "info";
}

interface UsePCIFormDataReturn {
  formData: { [controlTitle: string]: ControlAnswer };
  updateFormData: (
    controlTitle: string,
    field: string,
    value: string | boolean
  ) => void;
  updateEvidence: (
    controlTitle: string,
    responseId: number,
    field: string,
    value: string
  ) => void;
  addevidence: (controlTitle: string) => void;
  removeEvidence: (controlTitle: string, responseId: number) => void;
  handleSubmit: () => void;
  resetForm: () => void;
  getControlFormData: (controlTitle: string) => ControlAnswer | undefined;
  setControlFormData: (controlTitle: string, data: Partial<ControlAnswer>) => void;
  hasChanges: boolean;
  snackbar: SnackbarState;
  closeSnackbar: () => void;
  createEvidence: (
    controlTitle: string,
    evidenceCategory: string
  ) => evidence;
  updateOrCreateAssessorResponse: (
    controlTitle: string,
    reportingInstructionId: string,
    field: string,
    value: string
  ) => void;
}

export const usePCIFormData = (
  data: MergedPCIDSSData
): UsePCIFormDataReturn => {
  const [formData, setFormData] = useState<{ [controlTitle: string]: ControlAnswer }>(
    {}
  );
  const [initialFormData, setInitialFormData] = useState<{
    [controlTitle: string]: ControlAnswer;
  }>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: "",
    type: "info",
  });
  const selectedProjectId = useAppSelector(
    (state: RootState) => state.projectView.selectedProject?._id
  );
  const selectedControl = useAppSelector(
    (state: RootState) => state.complianceReport.selectedControl
  );

  // Helper function to create initial data
  const createInitialData = (): { [controlTitle: string]: ControlAnswer } => {
    const initialData: { [controlTitle: string]: ControlAnswer } = {};
    data.requirements.forEach((requirement) => {
      requirement.subReq.forEach((subReq) => {
        subReq.controls.forEach((control) => {
          // Create initial evidences based on testing procedures
          const initialevidences: evidence[] = [];

          if (control.evidences && control.evidences.length > 0) {
            // Use existing evidences if available
            initialevidences.push(...control.evidences);
          } else if (
            control.testingProcedures &&
            control.testingProcedures.length > 0
          ) {
            // Create evidences based on testing procedures and reporting instructions
            control.testingProcedures.forEach((proc) => {
              if (
                proc.reportingInstructions &&
                proc.reportingInstructions.length > 0
              ) {
                proc.reportingInstructions.forEach((instruction) => {
                  initialevidences.push({
                    name: "",
                    url: "",
                    evidenceCategory: instruction.evidenceReference || 'document',
                    refName: "",
                    testingProcedure: instruction.id
                  });
                });
              }
            });
          }

          initialData[control.title] = {
            controlNo: control.controlNo || control.title,
            controlAssessmentFinding: control.controlAssessmentFinding || "In Place",
            compensatingControl: control.compensatingControl || false,
            customizedApproach: control.customizedApproach || false,
            detailed_finding: control.detailed_finding || "",
            evidences: initialevidences,
          };
        });
      });
    });
    return initialData;
  };

  // Initialize form data when component mounts or data changes
  useEffect(() => {
    const initialData = createInitialData();
    setFormData(initialData);
    setInitialFormData(JSON.parse(JSON.stringify(initialData)));
    setHasChanges(false);
  }, []);

  const axios = useAxios();
  const dispatch = useDispatch();

  // Check if form has changes
  useEffect(() => {
    const hasFormChanges =
      JSON.stringify(formData) !== JSON.stringify(initialFormData);
    setHasChanges(hasFormChanges);

    if (hasFormChanges) {
      dispatch(markAsDirty());
    } else dispatch(markAsClean());
  }, [formData, initialFormData]);

  // Show snackbar
  const showSnackbar = (
    message: string,
    type: "success" | "error" | "info"
  ) => {
    setSnackbar({ open: true, message, type });
    setTimeout(() => {
      closeSnackbar();
    }, 1500);
  };

  // Close snackbar
  const closeSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  // Update form data for a specific control
  const updateFormData = (
    controlTitle: string,
    field: string,
    value: string | boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [controlTitle]: {
        ...prev[controlTitle],
        [field]: value,
      },
    }));
  };

  // Update evidence for a specific control
  const updateEvidence = (
    controlTitle: string,
    responseId: number,
    field: string,
    value: string
  ) => {
    setFormData((prev) => ({
      ...prev,
      [controlTitle]: {
        ...prev[controlTitle],
        evidences: prev[controlTitle]?.evidences?.map((evidence) =>
          evidence.name === responseId.toString() // Using name as ID for now
            ? { ...evidence, [field]: value }
            : evidence
        ) || [],
      },
    }));
  };

  // Create a new evidence
  const createEvidence = (
    controlTitle: string, 
    evidenceCategory: string
  ): evidence => {
    const newEvidence: evidence = {
      name: "",
      url: "",
      evidenceCategory: evidenceCategory,
      refName: "",
      testingProcedure: ""
    };

    setFormData((prev) => ({
      ...prev,
      [controlTitle]: {
        ...prev[controlTitle],
        evidences: [
          ...(prev[controlTitle]?.evidences || []),
          newEvidence,
        ],
      },
    }));

    return newEvidence;
  };

  // Update or create assessor response based on evidenceReference and evidenceCategory
  const updateOrCreateAssessorResponse = (
    controlTitle: string,
    reportingInstructionId: string,
    field: string,
    value: string
  ) => {
    setFormData((prev) => {
      const currentEvidences = prev[controlTitle]?.evidences || [];
      
             // Find the control to get the testing procedures
       const control = data.requirements
         .flatMap(req => req.subReq)
         .flatMap(subReq => subReq.controls)
         .find(c => c.title === controlTitle);

      if (!control?.testingProcedures) {
        return prev;
      }

      // Find the specific reporting instruction
      let targetInstruction: ReportingInstruction | null = null;
      
      for (const proc of control.testingProcedures) {
        if (proc.reportingInstructions) {
          for (const instruction of proc.reportingInstructions) {
            if (instruction.id === reportingInstructionId) {
              targetInstruction = instruction;
              break;
            }
          }
        }
      }

      if (!targetInstruction) {
        return prev;
      }

      // Find existing evidence with matching evidenceReference and evidenceCategory
      const existingEvidenceIndex = currentEvidences.findIndex(
        (evidence) => 
          evidence.evidenceCategory === targetInstruction.evidenceReference &&
          evidence.refName === "" // Only match if refName is empty (not yet filled)
      );

      if (existingEvidenceIndex !== -1) {
        // Update existing evidence
        const updatedEvidences = [...currentEvidences];
        updatedEvidences[existingEvidenceIndex] = {
          ...updatedEvidences[existingEvidenceIndex],
          [field]: value,
        };

        return {
          ...prev,
          [controlTitle]: {
            ...prev[controlTitle],
            evidences: updatedEvidences,
          },
        };
      } else {
        // Create new evidence
        const newEvidence: evidence = {
          name: "",
          url: "",
          evidenceCategory: targetInstruction.evidenceReference || 'document',
          refName: field === "refName" ? value : "",
          testingProcedure: targetInstruction.testingProcedure || ""
        };

        return {
          ...prev,
          [controlTitle]: {
            ...prev[controlTitle],
            evidences: [...currentEvidences, newEvidence],
          },
        };
      }
    });
  };

  // Add new evidence
  const addevidence = (controlTitle: string) => {
    setFormData((prev) => {
      const currentEvidences = prev[controlTitle]?.evidences || [];
      const newEvidence: evidence = {
        name: "",
        url: "",
        evidenceCategory: "document",
        refName: "",
        testingProcedure: ""
      };
      
      return {
        ...prev,
        [controlTitle]: {
          ...prev[controlTitle],
          evidences: [...currentEvidences, newEvidence],
        },
      };
    });
  };

  // Remove evidence
  const removeEvidence = (controlTitle: string, responseId: number) => {
    setFormData((prev) => ({
      ...prev,
      [controlTitle]: {
        ...prev[controlTitle],
        evidences: prev[controlTitle]?.evidences?.filter(
          (_, index) => index !== responseId
        ) || [],
      },
    }));
  };

  // Handle form submission
  const handleSubmit = async () => {
    if (!selectedProjectId || !selectedControl) {
      showSnackbar("Missing project or control context", "error");
      return;
    }

    const controlTitle = selectedControl.id;
    const controlData = formData[controlTitle];

    if (!controlData) {
      showSnackbar("No data found for selected control", "error");
      return;
    }

    const payload: AppendixPayload = {
      projectId: selectedProjectId,
      controls: [controlData],
    };

    try {
      await createAppendixA(payload, axios);
      console.log("Submitted control data:", payload);

      // Mark as saved
      setInitialFormData(JSON.parse(JSON.stringify(formData)));
      setHasChanges(false);
      showSnackbar("Data submitted successfully!", "success");
    } catch (err) {
      console.error("Error submitting data:", err);
      showSnackbar("Failed to submit data", "error");
    }
  };

  // Reset form to initial state
  const resetForm = () => {
    const initialData = createInitialData();
    setFormData(initialData);
    setInitialFormData(JSON.parse(JSON.stringify(initialData)));
    setHasChanges(false);
    // Show info snackbar
    showSnackbar("Form has been reset", "info");
  };

  // Get form data for a specific control
  const getControlFormData = (controlTitle: string): ControlAnswer | undefined => {
    return formData[controlTitle];
  };

  // Set form data for a specific control
  const setControlFormData = (controlTitle: string, data: Partial<ControlAnswer>) => {
    setFormData((prev) => ({
      ...prev,
      [controlTitle]: {
        ...prev[controlTitle],
        ...data,
      },
    }));
  };

  return {
    formData,
    updateFormData,
    updateEvidence,
    addevidence,
    removeEvidence,
    handleSubmit,
    resetForm,
    getControlFormData,
    setControlFormData,
    hasChanges,
    snackbar,
    closeSnackbar,
    createEvidence,
    updateOrCreateAssessorResponse,
  };
};
