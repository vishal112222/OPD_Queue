import { useState, useCallback } from 'react';

export interface ScopeOfWorkProduct {
  id: number;
  name: string;
  version: string;
  standard: string;
  listingReference: string;
  expiryDate: string;
}

export interface ScopeOfWorkData {
  ScopeEvaluationDifference_Description: string;
  AssessorName_ScopeAttestation: string;
  ExcludedScopeAreas_Description: string;
  ScopeReductionFactors_Identification: string;
  SAQEligibilityCriteria_Description: string;
  AssessorsValidation_AddInfo: string;
  ScopeReductionSegmentation_Yes: boolean;
  ScopeReductionSegmentation_No: boolean;
  AssessorNetworkScope: string;
  ImplemetedSeg_Desc: string;
  OutOfScopeEnv_Seg: string;
  Assessor_SegVerification: string;
  UsesValidatedPCIProducts_Yes: boolean;
  UsesValidatedPCIProducts_No: boolean;
  AssessorName_SolutionImplementation: string;
  AdditionalComments_Findings: string;
  ValidatedProducts: ScopeOfWorkProduct[];
}

const initialData: ScopeOfWorkData = {
  ScopeEvaluationDifference_Description: '',
  AssessorName_ScopeAttestation: '',
  ExcludedScopeAreas_Description: '',
  ScopeReductionFactors_Identification: '',
  SAQEligibilityCriteria_Description: '',
  AssessorsValidation_AddInfo: '',
  ScopeReductionSegmentation_Yes: false,
  ScopeReductionSegmentation_No: false,
  AssessorNetworkScope: '',
  ImplemetedSeg_Desc: '',
  OutOfScopeEnv_Seg: '',
  Assessor_SegVerification: '',
  UsesValidatedPCIProducts_Yes: false,
  UsesValidatedPCIProducts_No: false,
  AssessorName_SolutionImplementation: '',
  AdditionalComments_Findings: '',
  ValidatedProducts: [
    {
      id: 1,
      name: '',
      version: '',
      standard: '',
      listingReference: '',
      expiryDate: '',
    },
  ],
};

export const useScopeOfWork = (onSubmit?: (data: ScopeOfWorkData) => void) => {
  const [formData, setFormData] = useState<ScopeOfWorkData>(initialData);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, value, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  }, []);

  const updateProduct = useCallback((id: number, field: keyof ScopeOfWorkProduct, value: string) => {
    setFormData(prev => ({
      ...prev,
      ValidatedProducts: prev.ValidatedProducts.map(product =>
        product.id === id ? { ...product, [field]: value } : product
      ),
    }));
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(formData);
      } else {
        console.log('Scope of Work Form submitted:', formData);
      }
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  }, [formData, onSubmit]);

  return {
    formData,
    isSubmitting,
    handleInputChange,
    handleSubmit,
    updateProduct,
  };
};



