import { useState, useCallback, useEffect } from 'react';
import { RootState, useAppSelector } from '../../../../redux/store';
import useAxios from '../../../../api/useAxios';
import { getInterviewEvidences, getDocumentEvidences, getOtherEvidences } from '../../../../api/AssetControl';
import { Evidence } from '../../../../redux/assessmentSlice';
import { upsertSamplingEvidence, getSamplingEvidenceByProjectId, SamplingEvidencePayload } from '../../../../api/samplingEvidence';

// Types for the form data
interface SampleSetRow {
  TestedSampleSetRefNumber: string;
  SampleTypeDescription: string;
  SampleSetItemsList: string;
  SelectionMethod: string;
  TotalSampledCount: string;
  TotalPopulationCount: string;
}

interface DocumentEvidenceRow {
  DocumentReviewEvidenceReferenceNumber: string;
  DocumentNameAndVersion: string;
  DocumentPurposeDescription: string;
  DocumentRevisionDate: string;
}

interface InterviewEvidenceRow {
  InterviewEvidenceReferenceNumber: string;
  InterviewEvidenceWorkpaperTitle: string;
  InterviewTopicsDescription: string;
  IntervieweeRoles: string;
}

interface AssessmentEvidenceRow {
  AEvidenceRefNo: string;
  ATitle_Evidence: string;
  ATopicsCovered: string;
  ASampleSetRefNo: string;
}

interface SamplingEvidenceFormData {
  // Evidence Retention fields
  EvidenceRepoDetails: string;
  EvidenceRepoControlEntities: string;
  EvidenceRetention_3Years_Yes: boolean;
  EvidenceRetention_3Years_No: boolean;
  EvidenceAttestingAssessor: string;
  
  // Sampling fields
  Sampling_Used_Yes: boolean;
  Sampling_Used_No: boolean;
  Attesting_Assessor: string;
  Sampling_Rationale_Desc: string;
  Sampling_Method_justification: string;
  StandardSampleControls_Yes: boolean;
  StandardSampleControls_No: boolean;
  StandardSample_Desc: string;
  
  // Table data
  sampleSets: SampleSetRow[];
  documentEvidence: DocumentEvidenceRow[];
  interviewEvidence: InterviewEvidenceRow[];
  assessmentEvidence: AssessmentEvidenceRow[];
}

const initialFormData: SamplingEvidenceFormData = {
  EvidenceRepoDetails: '',
  EvidenceRepoControlEntities: '',
  EvidenceRetention_3Years_Yes: false,
  EvidenceRetention_3Years_No: false,
  EvidenceAttestingAssessor: '',
  Sampling_Used_Yes: false,
  Sampling_Used_No: false,
  Attesting_Assessor: '',
  Sampling_Rationale_Desc: '',
  Sampling_Method_justification: '',
  StandardSampleControls_Yes: false,
  StandardSampleControls_No: false,
  StandardSample_Desc: '',
  sampleSets: [{
    TestedSampleSetRefNumber: '',
    SampleTypeDescription: '',
    SampleSetItemsList: '',
    SelectionMethod: '',
    TotalSampledCount: '',
    TotalPopulationCount: ''
  }],
  documentEvidence: [{
    DocumentReviewEvidenceReferenceNumber: '',
    DocumentNameAndVersion: '',
    DocumentPurposeDescription: '',
    DocumentRevisionDate: ''
  }],
  interviewEvidence: [{
    InterviewEvidenceReferenceNumber: '',
    InterviewEvidenceWorkpaperTitle: '',
    InterviewTopicsDescription: '',
    IntervieweeRoles: ''
  }],
  assessmentEvidence: [{
    AEvidenceRefNo: '',
    ATitle_Evidence: '',
    ATopicsCovered: '',
    ASampleSetRefNo: ''
  }]
};

export const useSamplingEvidence = () => {
  const [formData, setFormData] = useState<SamplingEvidenceFormData>(initialFormData);
  const selectedProjectId = useAppSelector(
    (state: RootState) => state.projectView.selectedProject?._id
  );
  const axiosInstance = useAxios();
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Handle regular input changes
  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Handle mutually exclusive checkboxes
    if (type === 'checkbox') {
      if (name === 'EvidenceRetention_3Years_Yes' && checked) {
        setFormData(prev => ({ ...prev, EvidenceRetention_3Years_No: false }));
      } else if (name === 'EvidenceRetention_3Years_No' && checked) {
        setFormData(prev => ({ ...prev, EvidenceRetention_3Years_Yes: false }));
      } else if (name === 'Sampling_Used_Yes' && checked) {
        setFormData(prev => ({ ...prev, Sampling_Used_No: false }));
      } else if (name === 'Sampling_Used_No' && checked) {
        setFormData(prev => ({ ...prev, Sampling_Used_Yes: false }));
      } else if (name === 'StandardSampleControls_Yes' && checked) {
        setFormData(prev => ({ ...prev, StandardSampleControls_No: false }));
      } else if (name === 'StandardSampleControls_No' && checked) {
        setFormData(prev => ({ ...prev, StandardSampleControls_Yes: false }));
      }
    }
  }, []);

  // Handle table row changes
  const handleTableInputChange = useCallback((
    tableType: 'sampleSets' | 'documentEvidence' | 'interviewEvidence' | 'assessmentEvidence',
    rowIndex: number,
    fieldName: string,
    value: string
  ) => {
    setFormData(prev => ({
      ...prev,
      [tableType]: prev[tableType].map((row, index) => 
        index === rowIndex ? { ...row, [fieldName]: value } : row
      )
    }));
  }, []);

  // Add new row to table
  const addTableRow = useCallback((tableType: 'sampleSets' | 'documentEvidence' | 'interviewEvidence' | 'assessmentEvidence') => {
    const newRow = (() => {
      switch (tableType) {
        case 'sampleSets':
          return {
            TestedSampleSetRefNumber: '',
            SampleTypeDescription: '',
            SampleSetItemsList: '',
            SelectionMethod: '',
            TotalSampledCount: '',
            TotalPopulationCount: ''
          };
        case 'documentEvidence':
          return {
            DocumentReviewEvidenceReferenceNumber: '',
            DocumentNameAndVersion: '',
            DocumentPurposeDescription: '',
            DocumentRevisionDate: ''
          };
        case 'interviewEvidence':
          return {
            InterviewEvidenceReferenceNumber: '',
            InterviewEvidenceWorkpaperTitle: '',
            InterviewTopicsDescription: '',
            IntervieweeRoles: ''
          };
        case 'assessmentEvidence':
          return {
            AEvidenceRefNo: '',
            ATitle_Evidence: '',
            ATopicsCovered: '',
            ASampleSetRefNo: ''
          };
        default:
          return {};
      }
    })();

    setFormData(prev => ({
      ...prev,
      [tableType]: [...prev[tableType], newRow]
    }));
  }, []);

  // Remove row from table
  const removeTableRow = useCallback((
    tableType: 'sampleSets' | 'documentEvidence' | 'interviewEvidence' | 'assessmentEvidence',
    rowIndex: number
  ) => {
    setFormData(prev => ({
      ...prev,
      [tableType]: prev[tableType].filter((_, index) => index !== rowIndex)
    }));
  }, []);

  // Handle form submission
  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedProjectId) {
      setSaveMessage({ type: 'error', text: 'No project selected' });
      return;
    }
    
    // Validation logic
    const errors: string[] = [];
    
    if (!formData.EvidenceRepoDetails.trim()) {
      errors.push('Evidence repository details are required');
    }
    
    if (!formData.EvidenceRepoControlEntities.trim()) {
      errors.push('Evidence repository control entities are required');
    }
    
    if (!formData.EvidenceRetention_3Years_Yes && !formData.EvidenceRetention_3Years_No) {
      errors.push('Please indicate if evidence retention requirements are understood');
    }
    
    if (!formData.Sampling_Used_Yes && !formData.Sampling_Used_No) {
      errors.push('Please indicate if sampling is used');
    }
    
    if (formData.Sampling_Used_No && !formData.Attesting_Assessor.trim()) {
      errors.push('Attesting assessor name is required when sampling is not used');
    }
    
    if (formData.Sampling_Used_Yes) {
      if (!formData.Sampling_Rationale_Desc.trim()) {
        errors.push('Sampling rationale description is required');
      }
      if (!formData.Sampling_Method_justification.trim()) {
        errors.push('Sampling method justification is required');
      }
    }
    
    if (errors.length > 0) {
      setSaveMessage({ type: 'error', text: 'Please fix the following errors:\n' + errors.join('\n') });
      return;
    }
    
    setIsSaving(true);
    setSaveMessage(null);
    
    try {
      // Prepare data for API - filter out empty table rows
      const payload: SamplingEvidencePayload = {
        projectId: selectedProjectId,
        EvidenceRepoDetails: formData.EvidenceRepoDetails,
        EvidenceRepoControlEntities: formData.EvidenceRepoControlEntities,
        EvidenceRetention_3Years_Yes: formData.EvidenceRetention_3Years_Yes,
        EvidenceRetention_3Years_No: formData.EvidenceRetention_3Years_No,
        EvidenceAttestingAssessor: formData.EvidenceAttestingAssessor,
        Sampling_Used_Yes: formData.Sampling_Used_Yes,
        Sampling_Used_No: formData.Sampling_Used_No,
        Attesting_Assessor: formData.Attesting_Assessor,
        Sampling_Rationale_Desc: formData.Sampling_Rationale_Desc,
        Sampling_Method_justification: formData.Sampling_Method_justification,
        StandardSampleControls_Yes: formData.StandardSampleControls_Yes,
        StandardSampleControls_No: formData.StandardSampleControls_No,
        StandardSample_Desc: formData.StandardSample_Desc,
        // Filter out empty rows from tables
        sampleSets: formData.sampleSets.filter(row => 
          row.TestedSampleSetRefNumber.trim() || 
          row.SampleTypeDescription.trim() || 
          row.SampleSetItemsList.trim()
        ),
        documentEvidence: formData.documentEvidence.filter(row => 
          row.DocumentReviewEvidenceReferenceNumber.trim() || 
          row.DocumentNameAndVersion.trim() || 
          row.DocumentPurposeDescription.trim()
        ),
        interviewEvidence: formData.interviewEvidence.filter(row => 
          row.InterviewEvidenceReferenceNumber.trim() || 
          row.InterviewEvidenceWorkpaperTitle.trim() || 
          row.InterviewTopicsDescription.trim()
        ),
        assessmentEvidence: formData.assessmentEvidence.filter(row => 
          row.AEvidenceRefNo.trim() || 
          row.ATitle_Evidence.trim() || 
          row.ATopicsCovered.trim()
        ),
      };

      const response = await upsertSamplingEvidence(payload, axiosInstance);
      
      if (response.data) {
        setSaveMessage({ type: 'success', text: response.data.message || 'Sampling evidence saved successfully!' });
        // Optionally update form data with response data
        if (response.data.data) {
          setFormData(response.data.data);
        }
      }
    } catch (error: unknown) {
      console.error('Error saving sampling evidence:', error);
      const errorMessage = (error as { response?: { data?: { message?: string }; message?: string }; message?: string })?.response?.data?.message 
        || (error as { message?: string })?.message 
        || 'Failed to save sampling evidence';
      setSaveMessage({ type: 'error', text: errorMessage });
    } finally {
      setIsSaving(false);
      // Clear message after 5 seconds
      setTimeout(() => setSaveMessage(null), 5000);
    }
  }, [formData, selectedProjectId, axiosInstance]);

  // Reset form
  const resetForm = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  // Get form data as JSON
  const getFormDataAsJSON = useCallback(() => {
    return JSON.stringify(formData, null, 2);
  }, [formData]);

  // Fetch existing sampling evidence data and evidences from API
  useEffect(() => {
    const fetchData = async () => {
      if (!selectedProjectId) return;

      setIsLoading(true);
      try {
        // Always fetch from AssetControl APIs and saved sampling evidence data in parallel
        const [samplingEvidenceData, interviewEvidences, documentEvidences, otherEvidences] = await Promise.all([
          getSamplingEvidenceByProjectId(selectedProjectId, axiosInstance).catch(() => null),
          getInterviewEvidences(axiosInstance, selectedProjectId).catch(() => []),
          getDocumentEvidences(axiosInstance, selectedProjectId).catch(() => []),
          getOtherEvidences(axiosInstance, selectedProjectId).catch(() => [])
        ]);

        // Always map evidences from AssetControl API to table format
        // Map interview evidences to table format
        const mappedInterviewEvidence: InterviewEvidenceRow[] = interviewEvidences.length > 0
          ? interviewEvidences.map((evidence: Evidence, index: number) => ({
              InterviewEvidenceReferenceNumber: evidence.refName || `Int-${String(index + 1).padStart(2, '0')}`,
              InterviewEvidenceWorkpaperTitle: evidence.name || '',
              InterviewTopicsDescription: evidence.testingProcedure || '',
              IntervieweeRoles: '' // This field might need to be extracted from evidence data if available
            }))
          : initialFormData.interviewEvidence;

        // Map document evidences to table format
        const mappedDocumentEvidence: DocumentEvidenceRow[] = documentEvidences.length > 0
          ? documentEvidences.map((evidence: Evidence, index: number) => ({
              DocumentReviewEvidenceReferenceNumber: evidence.refName || `Doc-${String(index + 1).padStart(2, '0')}`,
              DocumentNameAndVersion: evidence.name || '',
              DocumentPurposeDescription: evidence.testingProcedure || '',
              DocumentRevisionDate: evidence.uploadedAt 
                ? new Date(evidence.uploadedAt).toLocaleDateString('en-US', { 
                    year: 'numeric', 
                    month: '2-digit', 
                    day: '2-digit' 
                  })
                : ''
            }))
          : initialFormData.documentEvidence;

        // Map other evidences to table format
        const mappedAssessmentEvidence: AssessmentEvidenceRow[] = otherEvidences.length > 0
          ? otherEvidences.map((evidence: Evidence, index: number) => ({
              AEvidenceRefNo: evidence.refName || `Evidence-${String(index + 1).padStart(2, '0')}`,
              ATitle_Evidence: evidence.name || '',
              ATopicsCovered: evidence.testingProcedure || '',
              ASampleSetRefNo: '' // This might need to be linked to sample sets if available
            }))
          : initialFormData.assessmentEvidence;

        // Always use AssetControl API data for tables
        // If we have existing sampling evidence data, use it for form fields only
        if (samplingEvidenceData?.data) {
          const existingData = samplingEvidenceData.data;
          
          setFormData({
            // Use saved data for form fields
            EvidenceRepoDetails: existingData.EvidenceRepoDetails || '',
            EvidenceRepoControlEntities: existingData.EvidenceRepoControlEntities || '',
            EvidenceRetention_3Years_Yes: existingData.EvidenceRetention_3Years_Yes || false,
            EvidenceRetention_3Years_No: existingData.EvidenceRetention_3Years_No || false,
            EvidenceAttestingAssessor: existingData.EvidenceAttestingAssessor || '',
            Sampling_Used_Yes: existingData.Sampling_Used_Yes || false,
            Sampling_Used_No: existingData.Sampling_Used_No || false,
            Attesting_Assessor: existingData.Attesting_Assessor || '',
            Sampling_Rationale_Desc: existingData.Sampling_Rationale_Desc || '',
            Sampling_Method_justification: existingData.Sampling_Method_justification || '',
            StandardSampleControls_Yes: existingData.StandardSampleControls_Yes || false,
            StandardSampleControls_No: existingData.StandardSampleControls_No || false,
            StandardSample_Desc: existingData.StandardSample_Desc || '',
            // Always use AssetControl API data for tables
            sampleSets: existingData.sampleSets && existingData.sampleSets.length > 0 
              ? existingData.sampleSets 
              : initialFormData.sampleSets,
            documentEvidence: mappedDocumentEvidence,
            interviewEvidence: mappedInterviewEvidence,
            assessmentEvidence: mappedAssessmentEvidence,
          });
        } else {
          // If no saved data, use AssetControl API data for tables and default values for form fields
          setFormData(prev => ({
            ...prev,
            interviewEvidence: mappedInterviewEvidence,
            documentEvidence: mappedDocumentEvidence,
            assessmentEvidence: mappedAssessmentEvidence
          }));
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [selectedProjectId, axiosInstance]);

  return {
    formData,
    handleInputChange,
    handleTableInputChange,
    addTableRow,
    removeTableRow,
    handleSubmit,
    resetForm,
    getFormDataAsJSON,
    isLoading,
    isSaving,
    saveMessage
  };
};