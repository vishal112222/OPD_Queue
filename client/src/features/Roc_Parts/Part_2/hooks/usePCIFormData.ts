// hooks/usePCIFormData.ts
import { useState, useEffect } from "react";
import { assessorResponse, MergedPCIDSSData } from "../types";

export interface FormData {
  title: string;
  assessmentFinding: string;
  compensatingControl: boolean;
  customizedApproach: boolean;
  assessmentFindingDesc: string;
  assessorResponse: Array<{
    id: number;
    comment: string;
    evidenceNo: string;
    reportingInstructionId?: string;
  }>;
}

export interface SnackbarState {
  open: boolean;
  message: string;
  type: "success" | "error" | "info";
}

interface UsePCIFormDataReturn {
  formData: { [controlId: string]: FormData };
  updateFormData: (
    controlId: number,
    field: string,
    value: string | boolean
  ) => void;
  updateAssessorResponse: (
    controlId: number,
    responseId: number,
    field: string,
    value: string
  ) => void;
  addAssessorResponse: (controlId: number) => void;
  removeAssessorResponse: (controlId: number, responseId: number) => void;
  handleSubmit: () => void;
  resetForm: () => void;
  getControlFormData: (controlId: string) => FormData | undefined;
  setControlFormData: (controlId: string, data: Partial<FormData>) => void;
  hasChanges: boolean;
  snackbar: SnackbarState;
  closeSnackbar: () => void;
  createAssessorResponse: (controlId: string, procedureId: string, instructionIndex: number) => assessorResponse;
  updateOrCreateAssessorResponse: (
    controlId: number,
    procedureId: string,
    instructionIndex: number,
    field: string,
    value: string
  ) => void;
}

export const usePCIFormData = (
  data: MergedPCIDSSData
): UsePCIFormDataReturn => {
  const [formData, setFormData] = useState<{ [controlId: string]: FormData }>(
    {}
  );
  const [initialFormData, setInitialFormData] = useState<{
    [controlId: string]: FormData;
  }>({});
  const [hasChanges, setHasChanges] = useState(false);
  const [snackbar, setSnackbar] = useState<SnackbarState>({
    open: false,
    message: "",
    type: "info",
  });

  // Helper function to create initial data
  const createInitialData = (): { [controlId: string]: FormData } => {
    const initialData: { [controlId: string]: FormData } = {};
    data.requirements.forEach((requirement) => {
      requirement.subReq.forEach((subReq) => {
        subReq.controls.forEach((control) => {
          // Create initial assessor responses based on testing procedures
          const initialAssessorResponses = [];
          
          if (control.assessorResponse && control.assessorResponse.length > 0) {
            // Use existing responses if available
            initialAssessorResponses.push(...control.assessorResponse);
          } else if (control.testingProcedures && control.testingProcedures.length > 0) {
            // Create responses based on testing procedures and reporting instructions
            let responseId = 1;
            control.testingProcedures.forEach((proc) => {
              if (proc.reportingInstructions && proc.reportingInstructions.length > 0) {
                proc.reportingInstructions.forEach(() => {
                  initialAssessorResponses.push({
                    id: responseId++,
                    comment: "",
                    evidenceNo: "",
                    reportingInstructionId: proc.id
                  });
                });
              }
            });
          }
          
          // If no testing procedures exist, create empty array (no default empty response)
          initialData[control.id] = {
            title: control.title,
            assessmentFinding: control.assessmentFinding || "inPlace",
            compensatingControl: control.compensatingControl || false,
            customizedApproach: control.customizedApproach || false,
            assessmentFindingDesc: control.assessmentFindingDesc || "",
            assessorResponse: initialAssessorResponses,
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
    setInitialFormData(JSON.parse(JSON.stringify(initialData))); // Deep copy
    setHasChanges(false);
  }, [data]);

  // Check if form has changes
  useEffect(() => {
    const hasFormChanges =
      JSON.stringify(formData) !== JSON.stringify(initialFormData);
    setHasChanges(hasFormChanges);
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
    controlId: number,
    field: string,
    value: string | boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [controlId]: {
        ...prev[controlId],
        [field]: value,
      },
    }));
  };

  // Update assessor response for a specific control
  const updateAssessorResponse = (
    controlId: number,
    responseId: number,
    field: string,
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      [controlId]: {
        ...prev[controlId],
        assessorResponse: prev[controlId]?.assessorResponse?.map(response => 
          response.id === responseId 
            ? { ...response, [field]: value }
            : response
        ) || []
      }
    }));
  };

  // Create a new assessor response
  const createAssessorResponse = (controlId: string, procedureId: string, ) => {
    const newResponse = {
      id: Date.now() + Math.random(), // Better unique ID
      comment: '',
      evidenceNo: '',
      reportingInstructionId: procedureId
    };
    
    setFormData(prev => ({
      ...prev,
      [controlId]: {
        ...prev[controlId],
        assessorResponse: [...(prev[controlId]?.assessorResponse || []), newResponse]
      }
    }));
    
    return newResponse;
  };

  // Update or create assessor response - this is the key function you need
  const updateOrCreateAssessorResponse = (
    controlId: number,
    procedureId: string,
    instructionIndex: number,
    field: string,
    value: string
  ) => {
    setFormData(prev => {
      const currentResponses = prev[controlId]?.assessorResponse || [];
      
      // Try to find existing response by reportingInstructionId
      let existingResponse = currentResponses.find(
        response => response.reportingInstructionId === procedureId
      );
      
      // If multiple responses have the same reportingInstructionId, use index
      if (existingResponse) {
        const responsesWithSameId = currentResponses.filter(
          response => response.reportingInstructionId === procedureId
        );
        
        if (responsesWithSameId.length > 1) {
          existingResponse = responsesWithSameId[instructionIndex];
        }
      }
      
      if (existingResponse) {
        // Update existing response
        return {
          ...prev,
          [controlId]: {
            ...prev[controlId],
            assessorResponse: currentResponses.map(response => 
              response.id === existingResponse.id 
                ? { ...response, [field]: value }
                : response
            )
          }
        };
      } else {
        // Create new response
        const newResponse = {
          id: Date.now() + Math.random(),
          comment: field === 'comment' ? value : '',
          evidenceNo: field === 'evidenceNo' ? value : '',
          reportingInstructionId: procedureId
        };
        
        return {
          ...prev,
          [controlId]: {
            ...prev[controlId],
            assessorResponse: [...currentResponses, newResponse]
          }
        };
      }
    });
  };

  // Add new assessor response
  const addAssessorResponse = (controlId: number) => {
    setFormData((prev) => {
      const currentResponses = prev[controlId].assessorResponse;
      const newId = Math.max(...currentResponses.map((r) => r.id), 0) + 1;
      return {
        ...prev,
        [controlId]: {
          ...prev[controlId],
          assessorResponse: [
            ...currentResponses,
            { id: newId, comment: "", evidenceNo: "" },
          ],
        },
      };
    });
  };

  // Remove assessor response
  const removeAssessorResponse = (controlId: number, responseId: number) => {
    setFormData((prev) => ({
      ...prev,
      [controlId]: {
        ...prev[controlId],
        assessorResponse: prev[controlId].assessorResponse.filter(
          (response) => response.id !== responseId
        ),
      },
    }));
  };

  // Handle form submission
  const handleSubmit = () => {
    console.log("Form Data Collected:", formData);
    // Log individual control data
    Object.entries(formData).forEach(([controlId, data]) => {
      console.log(`Control ${controlId}:`, data);
    });
    // Update initial form data to current state (so changes are considered "saved")
    setInitialFormData(JSON.parse(JSON.stringify(formData)));
    setHasChanges(false);
    // Show success snackbar
    showSnackbar("Data submitted successfully!", "success");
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
  const getControlFormData = (controlId: string): FormData | undefined => {
    return formData[controlId];
  };

  // Set form data for a specific control
  const setControlFormData = (controlId: string, data: Partial<FormData>) => {
    setFormData((prev) => ({
      ...prev,
      [controlId]: {
        ...prev[controlId],
        ...data,
      },
    }));
  };

  return {
    formData,
    updateFormData,
    updateAssessorResponse,
    addAssessorResponse,
    removeAssessorResponse,
    handleSubmit,
    resetForm,
    getControlFormData,
    setControlFormData,
    hasChanges,
    snackbar,
    closeSnackbar,
    createAssessorResponse,
    updateOrCreateAssessorResponse,
  };
};