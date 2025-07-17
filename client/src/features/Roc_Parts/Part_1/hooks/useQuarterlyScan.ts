import { useState, useCallback } from 'react';

export interface QuarterlyScanFormData {
  // External Scan Results
  QuarterlyASVScanDates: string;
  ASVNamePerformingScan: string;
  VulnerabilitiesFoundFailedInitialScan_Yes: boolean;
  VulnerabilitiesFoundFailedInitialScan_No: boolean;
  RescanDatesAfterVulnerabilitiesCorrected: string;
  
  // Initial Assessment
  Initial_Assessment_Yes: boolean;
  Initial_Assessment_No: boolean;
  QuarterlyScanDocName: string;
  External_Scan_AssessorComments: string;
  
  // Attestations of Scan Compliance
  isASVScanCompliant_Yes: boolean;
  isASVScanCompliant_No: boolean;
  
  // Internal Scan Results
  QuarterlyInternalVulnerabilityScanDates: string;
  AuthenticatedScanPerformed_Yes: boolean;
  AuthenticatedScanPerformed_No: boolean;
  HighRiskCriticalVulnerabilitiesFound_Yes: boolean;
  HighRiskCriticalVulnerabilitiesFound_No: boolean;
  RescanDates_CorrectedVulnerabilities: string;
  
  // Internal Initial Assessment
  Internal_InitialCompliant_Yes: boolean;
  Internal_InitialCompliant_No: boolean;
  InternalScanPolicyDocName: string;
  Internal_Scan_AssessorComments: string;
}

const initialFormData: QuarterlyScanFormData = {
  QuarterlyASVScanDates: '',
  ASVNamePerformingScan: '',
  VulnerabilitiesFoundFailedInitialScan_Yes: false,
  VulnerabilitiesFoundFailedInitialScan_No: false,
  RescanDatesAfterVulnerabilitiesCorrected: '',
  Initial_Assessment_Yes: false,
  Initial_Assessment_No: false,
  QuarterlyScanDocName: '',
  External_Scan_AssessorComments: '',
  isASVScanCompliant_Yes: false,
  isASVScanCompliant_No: false,
  QuarterlyInternalVulnerabilityScanDates: '',
  AuthenticatedScanPerformed_Yes: false,
  AuthenticatedScanPerformed_No: false,
  HighRiskCriticalVulnerabilitiesFound_Yes: false,
  HighRiskCriticalVulnerabilitiesFound_No: false,
  RescanDates_CorrectedVulnerabilities: '',
  Internal_InitialCompliant_Yes: false,
  Internal_InitialCompliant_No: false,
  InternalScanPolicyDocName: '',
  Internal_Scan_AssessorComments: '',
};

export const useQuarterlyScanForm = () => {
  const [formData, setFormData] = useState<QuarterlyScanFormData>(initialFormData);
  const [errors, setErrors] = useState<Partial<Record<keyof QuarterlyScanFormData, string>>>({});

  const handleInputChange = useCallback((name: keyof QuarterlyScanFormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing/changing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  }, [errors]);

  const handleCheckboxChange = useCallback((name: keyof QuarterlyScanFormData, checked: boolean) => {
    setFormData(prev => {
      const newData = { ...prev };
      
      // Handle mutually exclusive checkboxes
      if (name === 'VulnerabilitiesFoundFailedInitialScan_Yes' && checked) {
        newData.VulnerabilitiesFoundFailedInitialScan_Yes = true;
      } else if (name === 'VulnerabilitiesFoundFailedInitialScan_No' && checked) {
        newData.VulnerabilitiesFoundFailedInitialScan_No = true;
      } else if (name === 'Initial_Assessment_Yes' && checked) {
        newData.Initial_Assessment_Yes = true;
      } else if (name === 'Initial_Assessment_No' && checked) {
        newData.Initial_Assessment_No = true;
      } else if (name === 'isASVScanCompliant_Yes' && checked) {
        newData.isASVScanCompliant_Yes = true;
      } else if (name === 'isASVScanCompliant_No' && checked) {
        newData.isASVScanCompliant_No = true;
      } else if (name === 'AuthenticatedScanPerformed_Yes' && checked) {
        newData.AuthenticatedScanPerformed_Yes = true;
      } else if (name === 'AuthenticatedScanPerformed_No' && checked) {
        newData.AuthenticatedScanPerformed_No = true;
      } else if (name === 'HighRiskCriticalVulnerabilitiesFound_Yes' && checked) {
        newData.HighRiskCriticalVulnerabilitiesFound_Yes = true;
      } else if (name === 'HighRiskCriticalVulnerabilitiesFound_No' && checked) {
        newData.HighRiskCriticalVulnerabilitiesFound_No = true;
      } else if (name === 'Internal_InitialCompliant_Yes' && checked) {
        newData.Internal_InitialCompliant_Yes = true;
      } else if (name === 'Internal_InitialCompliant_No' && checked) {
        newData.Internal_InitialCompliant_No = true;
      }
      return newData;
    });
  }, []);

  const validateForm = useCallback((): boolean => {
    const newErrors: Partial<Record<keyof QuarterlyScanFormData, string>> = {};

    // Validate required fields
    if (!formData.QuarterlyASVScanDates.trim()) {
      newErrors.QuarterlyASVScanDates = 'ASV scan dates are required';
    }
    
    if (!formData.ASVNamePerformingScan.trim()) {
      newErrors.ASVNamePerformingScan = 'ASV name is required';
    }

    if (!formData.VulnerabilitiesFoundFailedInitialScan_Yes && !formData.VulnerabilitiesFoundFailedInitialScan_No) {
      newErrors.VulnerabilitiesFoundFailedInitialScan_Yes = 'Please select whether vulnerabilities were found';
    }

    if (!formData.Initial_Assessment_Yes && !formData.Initial_Assessment_No) {
      newErrors.Initial_Assessment_Yes = 'Please indicate if this is an initial assessment';
    }

    if (!formData.isASVScanCompliant_Yes && !formData.isASVScanCompliant_No) {
      newErrors.isASVScanCompliant_Yes = 'Please confirm ASV scan compliance';
    }

    if (!formData.QuarterlyInternalVulnerabilityScanDates.trim()) {
      newErrors.QuarterlyInternalVulnerabilityScanDates = 'Internal scan dates are required';
    }

    if (!formData.AuthenticatedScanPerformed_Yes && !formData.AuthenticatedScanPerformed_No) {
      newErrors.AuthenticatedScanPerformed_Yes = 'Please indicate if authenticated scanning was performed';
    }

    if (!formData.HighRiskCriticalVulnerabilitiesFound_Yes && !formData.HighRiskCriticalVulnerabilitiesFound_No) {
      newErrors.HighRiskCriticalVulnerabilitiesFound_Yes = 'Please indicate if high-risk vulnerabilities were found';
    }

    if (!formData.Internal_InitialCompliant_Yes && !formData.Internal_InitialCompliant_No) {
      newErrors.Internal_InitialCompliant_Yes = 'Please indicate if this is an initial internal assessment';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      console.log('Form submitted successfully:', formData);
      // Handle form submission here
      return true;
    }
    
    return false;
  }, [formData, validateForm]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setErrors({});
  }, []);

  return {
    formData,
    errors,
    handleInputChange,
    handleCheckboxChange,
    handleSubmit,
    resetForm,
    validateForm
  };
};