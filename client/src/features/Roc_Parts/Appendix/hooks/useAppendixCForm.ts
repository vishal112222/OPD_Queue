import { useState } from 'react';

// Define the form data structure
interface AppendixCFormData {
  requirementNumber: string;
  requirementDefinition: string;
  constraints: string;
  compensatingControlsDefinition: string;
  originalObjective: string;
  compensatingObjective: string;
  identifiedRisk: string;
  validationMethod: string;
  maintenanceProcess: string;
}

// Initial form state
const initialFormData: AppendixCFormData = {
  requirementNumber: '',
  requirementDefinition: '',
  constraints: '',
  compensatingControlsDefinition: '',
  originalObjective: '',
  compensatingObjective: '',
  identifiedRisk: '',
  validationMethod: '',
  maintenanceProcess: '',
};

export const useAppendixCForm = () => {
  const [formData, setFormData] = useState<AppendixCFormData>(initialFormData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input changes
  const handleInputChange = (field: keyof AppendixCFormData, value: string) => {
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
      console.log('Appendix C Form Data:', formData);
      
      // Here you would typically send the data to your API
      // await submitAppendixCData(formData);
      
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
           formData.constraints.trim() !== '' &&
           formData.compensatingControlsDefinition.trim() !== '';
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