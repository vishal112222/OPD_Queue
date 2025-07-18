import { useState } from 'react';

// Define the form data structure
interface AppendixEFormData {
  requirementNumber: string;
  requirementDefinition: string;
  customizedControlName: string;
  controlDescription: string;
  objectiveMeeting: string;
  controlsMatrixDocumentation: string;
  targetedRiskAnalysis: string;
  assessorNames: string;
  // First testing procedure section
  testingProcedure1: string;
  whatTested1: string;
  evidenceExamined1: string;
  testingResults1: string;
  // Second testing procedure section (maintenance)
  testingProcedure2: string;
  whatTested2: string;
  evidenceExamined2: string;
  testingResults2: string;
}

// Initial form state
const initialFormData: AppendixEFormData = {
  requirementNumber: '',
  requirementDefinition: '',
  customizedControlName: '',
  controlDescription: '',
  objectiveMeeting: '',
  controlsMatrixDocumentation: '',
  targetedRiskAnalysis: '',
  assessorNames: '',
  testingProcedure1: '',
  whatTested1: '',
  evidenceExamined1: '',
  testingResults1: '',
  testingProcedure2: '',
  whatTested2: '',
  evidenceExamined2: '',
  testingResults2: '',
};

export const useAppendixEForm = () => {
  const [formData, setFormData] = useState<AppendixEFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleInputChange = (field: keyof AppendixEFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // For now, just console.log the data
      console.log('Appendix E Form Data:', formData);
      
      // Here you would typically send the data to your API
      // await submitAppendixEData(formData);
      
      // Form data is kept after successful submission
      // setFormData(initialFormData); // Removed to keep form data
      
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form to initial state
  const resetForm = () => {
    setFormData(initialFormData);
  };

  // Check if form is valid (basic validation)
  const isFormValid = () => {
    return formData.requirementNumber.trim() !== '' &&
           formData.customizedControlName.trim() !== '' &&
           formData.controlDescription.trim() !== '';
  };

  return {
    formData,
    isSubmitting,
    handleInputChange,
    handleSubmit,
    resetForm,
    isFormValid,
  };
};