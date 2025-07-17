// answersData.ts
import { PCIDSSAnswers } from './types';

export const answersData: PCIDSSAnswers = {
    findings: [
    {
      title: "1.1.1",
      assessmentFinding: "inPlace",
      compensatingControl: false,
      customizedApproach: false,
      assessmentFindingDesc: "Configuration standards have been defined, implemented, and maintained.",
      assessorResponse: [
        {
          id: 1, 
          comment: "Reviewed all config standards documentation", 
          evidenceNo: "EVID-001",
          reportingInstructionId: "1.1.1" // Maps to first reporting instruction
        },
        {
          id: 2, 
          comment: "Conducted interviews with relevant personnel", 
          evidenceNo: "EVID-002",
          reportingInstructionId: "1.1.1" // Maps to second reporting instruction (same ID but different index)
        }
      ],
    },
    {
      title: "1.1.2",
      assessmentFinding: "inPlace",
      compensatingControl: false,
      customizedApproach: false,
      assessmentFindingDesc: "Roles and responsibilities are properly documented and assigned.",
      assessorResponse: [
        {
          id: 3, 
          comment: "Examined documentation for roles and responsibilities", 
          evidenceNo: "EVID-003",
          reportingInstructionId: "1.1.2a" // Maps to first testing procedure
        },
        {
          id: 4, 
          comment: "Interviewed personnel to verify understanding", 
          evidenceNo: "EVID-004",
          reportingInstructionId: "1.1.2b" // Maps to second testing procedure
        }
      ],
    },
    {
        "title": "1.2.1",
        "assessmentFinding": "notApplicable",
        "compensatingControl": false,
        "customizedApproach": false,
        "assessmentFindingDesc": "Desc",
        "assessorResponse": [
            {
                "id": 1,
                "comment": "Comment 1",
                "evidenceNo": "098",
                "reportingInstructionId": "1.2.1a"
            },
            {
                "id": 2,
                "comment": "Comment 2",
                "evidenceNo": "231",
                "reportingInstructionId": "1.2.1b"
            }
        ]
    }
  ]
};
