import { useState, useCallback } from 'react';

export interface ContactInfoData {
  // Assessed Entity
  companyName: string;
  dba: string;
  mailingAddress: string;
  companyWebsite: string;
  contactName: string;
  contactTitle: string;
  contactPhone: string;
  contactEmail: string;
  
  // Internal Security Assessors
  isaName: string;
  
  // QSA Company
  qsaCompanyName: string;
  qsaMailingAddress: string;
  qsaCompanyWebsite: string;
  
  // Lead Qualified Security Assessor
  leadAssessorName: string;
  assessorPhone: string;
  assessorEmail: string;
  assessorCertificate: string;
  
  // Additional Assessors
  associateQsaName: string;
  associateQsaMentor: string;
  associateQsaCertificate: string;
  
  // QA Reviewer
  qaReviewerPhone: string;
  qaReviewerEmail: string;
  qaReviewerCredentials: string;

  // Date and Timeframe of Assessment
  dateOfReport: string;
  dateAssessmentStart: string;
  dateAssessmentEnd: string;
  datesSpentOnsite:string;

  //Remote Assessment Activities
  TestingPerformedOnsite: boolean;
  CombinationOnsiteRemote:boolean;
  TestingPerformedRemotely:boolean;
  IfRemoteWhy:string;

  //Additional Services Provided by QSA Company
  QSAConsultationOnControls_Yes:boolean;
  QSAConsultationOnControls_No:boolean;
  QSAConsultationNature_Description:string;
  Additional_Services_Reviewed:string;
  Conflict_Mitigation_Efforts:string;

  //Use of Subcontractors 
  Subcontracted_Yes:boolean;
  Subcontracted_No:boolean;
  Subcontracted_Desc:string;

  //Additional Information
  Consecutive_Roc_Years:string;

  //1.7	Overall Assessment Result
  FullAssessment_True:boolean;
  PartialAssessment_True:boolean;

  //Overall Assessment Result
  Compliant:boolean;
  Non_Compliant:boolean;
  Legal_Exception_Compliant:boolean;
}

export interface ContactInfoErrors {
  companyName?: string;
  contactName?: string;
  contactEmail?: string;
  [key: string]: string | undefined;
}

const initialData: ContactInfoData = {
  companyName: '',
  dba: '',
  mailingAddress: '',
  companyWebsite: '',
  contactName: '',
  contactTitle: '',
  contactPhone: '',
  contactEmail: '',
  isaName: '',
  qsaCompanyName: '',
  qsaMailingAddress: '',
  qsaCompanyWebsite: '',
  leadAssessorName: '',
  assessorPhone: '',
  assessorEmail: '',
  assessorCertificate: '',
  associateQsaName: '',
  associateQsaMentor: '',
  associateQsaCertificate: '',
  qaReviewerPhone: '',
  qaReviewerEmail: '',
  qaReviewerCredentials: '',
  dateOfReport:'',
  dateAssessmentStart: '',
  dateAssessmentEnd: '',
  datesSpentOnsite: '',
  TestingPerformedOnsite: false,
  CombinationOnsiteRemote: false,
  TestingPerformedRemotely: false,
  IfRemoteWhy: '',
  QSAConsultationOnControls_Yes: false,
  QSAConsultationOnControls_No: false,
  QSAConsultationNature_Description: '',
  Additional_Services_Reviewed: '',
  Conflict_Mitigation_Efforts: '',
  Subcontracted_Yes: false,
  Subcontracted_No: false,
  Subcontracted_Desc: '',
  Consecutive_Roc_Years: '',
  FullAssessment_True: false,
  PartialAssessment_True: false,
  Compliant: false,
  Non_Compliant: false,
  Legal_Exception_Compliant: false,
};

export const useContactInfo = (onSubmit?: (data: ContactInfoData) => void) => {
  const [formData, setFormData] = useState<ContactInfoData>(initialData);
  const [errors, setErrors] = useState<ContactInfoErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = useCallback((): boolean => {
    const newErrors: ContactInfoErrors = {};

    // Required fields validation
    if (!formData.companyName.trim()) {
      newErrors.companyName = 'Company name is required';
    }

    if (!formData.contactName.trim()) {
      newErrors.contactName = 'Contact name is required';
    }

    if (!formData.contactEmail.trim()) {
      newErrors.contactEmail = 'Contact email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.contactEmail)) {
      newErrors.contactEmail = 'Please enter a valid email address';
    }

    // Email validation for other email fields
    if (formData.assessorEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.assessorEmail)) {
      newErrors.assessorEmail = 'Please enter a valid email address';
    }

    if (formData.qaReviewerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.qaReviewerEmail)) {
      newErrors.qaReviewerEmail = 'Please enter a valid email address';
    }

    // URL validation
    if (formData.companyWebsite && !isValidUrl(formData.companyWebsite)) {
      newErrors.companyWebsite = 'Please enter a valid URL';
    }

    if (formData.qsaCompanyWebsite && !isValidUrl(formData.qsaCompanyWebsite)) {
      newErrors.qsaCompanyWebsite = 'Please enter a valid URL';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const isValidUrl = (url: string): boolean => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  }, [errors]);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    
    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        // Default behavior - could be API call or local storage
        console.log('Form submitted:', formData);
        // You could also save to localStorage here if needed
        // localStorage.setItem('contactInfo', JSON.stringify(formData));
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      // You could set a general error state here
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, validateForm, onSubmit]);

  const resetForm = useCallback(() => {
    setFormData(initialData);
    setErrors({});
  }, []);

  const updateField = useCallback((field: keyof ContactInfoData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);

  const loadFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem('contactInfo');
      if (stored) {
        const parsedData = JSON.parse(stored);
        setFormData(parsedData);
      }
    } catch (error) {
      console.error('Error loading from storage:', error);
    }
  }, []);

  const saveToStorage = useCallback(() => {
    try {
      localStorage.setItem('contactInfo', JSON.stringify(formData));
    } catch (error) {
      console.error('Error saving to storage:', error);
    }
  }, [formData]);

  return {
    formData,
    errors,
    isSubmitting,
    handleInputChange,
    handleSubmit,
    resetForm,
    updateField,
    validateForm,
    loadFromStorage,
    saveToStorage
  };
};