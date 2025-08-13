import { ControlStructure } from "../../../Roc_Parts/Part_2/types";

// {
//                 id: 3,
//                 title: "1.2.3",
//                 desc: "",
//                 assessmentDesc: "",
//                 testingProcedures: [
//                   {
//                     id: "",
//                     description: "",
//                     reportingInstructions: [
//                       { id: "", description: "", evidenceReference: "" },
//                     ],
//                   },
//                 ],
//               },

export interface SubRequirement {
  id: number;
  title: string;
  desc?: string;
  controls?: ControlStructure[];
}

export interface Requirement {
  id: number;
  reqName: string;
  reqDesc?: string;
  subReq?: SubRequirement[];
}

export interface Requirements {
  part1: {
    id: number;
    title: string;
    requirements: Requirement[];
  };
  part2a: {
    id: number;
    title: string;
    requirements: Requirement[];
  };
  part2b: {
    id: number;
    title: string;
    requirements: Requirement[];
  };
  appendix: {
    id: number;
    title: string;
    requirements: Requirement[];
  };
}

// Define the requirement configuration array
const reqConfig: Requirements = {
  part1: {
    id: 1,
    title: "ROC Part 1 - Assessment overview",
    requirements: [
      {
        id: 1,
        reqName: "Contact Information",
      },
      {
        id: 2,
        reqName: "Business Overview",
      },
      {
        id: 3,
        reqName: "Scope of work",
      },
      {
        id: 4,
        reqName: "Reviewed Environments",
      },
      {
        id: 5,
        reqName: "Quarterly Scans",
      },
    ],
  },
  part2a: {
    id: 1,
    title: "ROC Part 2 - Sampling and Evidence",
    requirements: [
      {
        id: 1,
        reqName: "Sampling and Evidences",
      },
    ],
  },
  part2b: {
    id: 1,
    title: "ROC Part 2 - Findings and Observations",
    requirements: [
      {
        id: 1,
        reqName: "Req 1",
        reqDesc: "Install and Maintain Network Security Controls",
        subReq: [
          {
            id: 1.1,
            title: "Sub-req 1.1",
            desc: "Processes and mechanisms for installing and maintaining network security controls are defined and understood.",
            controls: [
              {
                id: 1,
                title: "1.1.1",
                desc: "All security policies and operational procedures that are identified in Requirement 1 are\n• Documented\n• Kept up to date\n• In use\n• Known to all affected parties",
                assessmentDesc:
                  "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
                testingProcedures: [
                  {
                    id: "1.1.1",
                    description:
                      "Examine documentation and interview personnel to verify that security policies and operational procedures identified in Requirement 1 are managed in accordance with all elements specified in this requirement.",
                    reportingInstructions: [
                      {
                        id: "1.1.1",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                      {
                        id: "1.1.1",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                        evidenceReference: "interview",
                      },
                    ],
                  },
                ],
              },
              {
                id: 2,
                title: "1.1.2",
                desc: "Roles and responsibilities for performing activities in Requirement 1 are:\n• Documented\n• Assigned\n• Understood.",
                assessmentDesc:
                  "Describe why the assessment finding was selected Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
                testingProcedures: [
                  {
                    id: "1.1.2a",
                    description:
                      "Examine documentation to verify that descriptions of roles and responsibilities for performing activities in Requirement 1 are documented and assigned.",
                    reportingInstructions: [
                      {
                        id: "1.1.2a",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                    ],
                  },
                  {
                    id: "1.1.2b",
                    description:
                      "Interview personnel responsible for performing activities in Requirement 1 to verify that roles and responsibilities are assigned as documented and are understood",
                    reportingInstructions: [
                      {
                        id: "1.1.2b",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                        evidenceReference: "interview",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 1.2,
            title: "Sub-req 1.2",
            desc: "Network security controls (NSCs) are configured and maintained.",
            controls: [
              {
                id: 1,
                title: "1.2.1",
                desc: "Configuration standards for NSC rulesets are:\n•	Defined\n •	Implemented\n •	Maintained",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "1.2.1a",
                    description:
                      "Examine the configuration standards for NSC rulesets to verify the standards are in accordance with all elements specified in this requirement.",
                    reportingInstructions: [
                      {
                        id: "1.2.1a",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all configuration standards examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                    ],
                  },
                  {
                    id: "1.2.1b",
                    description:
                      "Examine configuration settings for NSC rulesets to verify that rulesets are implemented according to the configuration standards.",
                    reportingInstructions: [
                      {
                        id: "1.2.1b",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all configuration settings examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                    ],
                  },
                ],
              },
              {
                id: 2,
                title: "1.2.2",
                desc: "All changes to network connections and to configurations of NSCs are approved and managed in accordance with the change control process defined at Requirement 6.5.1. ",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "1.2.2.a",
                    description:
                      "Examine documented procedures to verify that changes to network connections and configurations of NSCs are included in the formal change control process in accordance with Requirement 6.5.1.",
                    reportingInstructions: [
                      {
                        id: "1.2.2.a",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documented procedures examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                    ],
                  },
                  {
                    id: "1.2.2.b",
                    description:
                      "Examine network configuration settings to identify changes made to network connections. Interview responsible personnel and examine change control records to verify that identified changes to network connections were approved and managed in accordance with Requirement 6.5.1",
                    reportingInstructions: [
                      {
                        id: "1.2.2.b.i",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all network configuration settings examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                      {
                        id: "1.2.2.b.ii",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                        evidenceReference: "interview",
                      },
                      {
                        id: "1.2.2.b.iii",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all change control records examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                    ],
                  },
                ],
              },
              {
                id: 3,
                title: "1.2.3",
              },
              {
                id: 4,
                title: "1.2.4",
              },
              {
                id: 5,
                title: "1.2.5",
              },
              {
                id: 6,
                title: "1.2.6",
              },
              {
                id: 7,
                title: "1.2.7",
              },
              {
                id: 8,
                title: "1.2.8",
              },
            ],
          },
          {
            id: 1.3,
            title: "Sub-req 1.3",
            controls: [
              { id: 1, title: "1.3.1" },
              { id: 2, title: "1.3.2" },
              { id: 3, title: "1.3.3" },
            ],
          },
          {
            id: 1.4,
            title: "Sub-req 1.4",
            controls: [
              { id: 1, title: "1.4.1" },
              { id: 2, title: "1.4.2" },
              { id: 3, title: "1.4.3" },
              { id: 4, title: "1.4.4" },
              { id: 5, title: "1.4.5" },
            ],
          },
          {
            id: 1.5,
            title: "Sub-req 1.5",
            controls: [{ id: 1, title: "1.5.1" }],
          },
        ],
      },
      {
        id: 2,
        reqName: "Req 2",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "2.1.1" },
              { id: 2, title: "2.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "2.2.1" },
              { id: 2, title: "2.2.2" },
              { id: 3, title: "2.2.3" },
              { id: 4, title: "2.2.4" },
              { id: 5, title: "2.2.5" },
              { id: 6, title: "2.2.6" },
              { id: 7, title: "2.2.7" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "2.3.1" },
              { id: 2, title: "2.3.2" },
            ],
          },
        ],
      },
      {
        id: 3,
        reqName: "Req 3",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "3.1.1" },
              { id: 2, title: "3.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [{ id: 1, title: "3.2.1" }],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "3.3.1" },
              { id: 2, title: "3.3.1.1" },
              { id: 3, title: "3.3.1.2" },
              { id: 4, title: "3.3.1.3" },
              { id: 5, title: "3.3.2" },
              { id: 6, title: "3.3.3" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "3.4.1" },
              { id: 2, title: "3.4.2" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [
              { id: 1, title: "3.5.1" },
              { id: 2, title: "3.5.1.1" },
              { id: 3, title: "3.5.1.2" },
              { id: 4, title: "3.5.1.3" },
            ],
          },
          {
            id: 6,
            title: "Sub-req 6",
            controls: [
              { id: 1, title: "3.6.1" },
              { id: 2, title: "3.6.1.1" },
              { id: 3, title: "3.6.1.2" },
              { id: 4, title: "3.6.1.3" },
              { id: 5, title: "3.6.1.4" },
            ],
          },
          {
            id: 7,
            title: "Sub-req 7",
            controls: [
              { id: 1, title: "3.7.1" },
              { id: 2, title: "3.7.2" },
              { id: 3, title: "3.7.3" },
              { id: 4, title: "3.7.4" },
              { id: 5, title: "3.7.5" },
              { id: 6, title: "3.7.6" },
              { id: 7, title: "3.7.7" },
              { id: 8, title: "3.7.8" },
              { id: 9, title: "3.7.9" },
            ],
          },
        ],
      },
      {
        id: 4,
        reqName: "Req 4",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "4.1.1" },
              { id: 2, title: "4.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "4.2.1" },
              { id: 2, title: "4.2.1.1" },
              { id: 3, title: "4.2.1.2" },
              { id: 4, title: "4.2.2" },
            ],
          },
        ],
      },
      {
  "id": 5,
  "reqName": "REQ005",
  "reqDesc": "Protect All Systems and Networks from Malicious Software",
  "subReq": [
    {
      "id": 5.1,
      "title": "SUBREQ005.1",
      "desc": "Processes and mechanisms for protecting systems and networks from malicious software are defined and understood.",
      "controls": [
        {
          "id": 1,
          "title": "5.1.1",
          "desc": "All security policies and operational procedures that are identified in Requirement 5 are: Documented, Kept up to date, In use, Known to all affected parties.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.1.1",
              "description": "Examine documentation and interview personnel to verify that security policies and operational procedures identified in Requirement 5 are managed in accordance with all elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.1.1",
                  "description": "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                  "evidenceReference": "document"
                },
                {
                  "id": "5.1.1",
                  "description": "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                  "evidenceReference": "interview"
                }
              ]
            }
          ]
        },
        {
          "id": 2,
          "title": "5.1.2",
          "desc": "Roles and responsibilities for performing activities in Requirement 5 are documented, assigned, and understood.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.1.2a",
              "description": "Examine documentation to verify that descriptions of roles and responsibilities for performing activities in Requirement 5 are documented and assigned.",
              "reportingInstructions": [
                {
                  "id": "5.1.2a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                  "evidenceReference": "document"
                }
              ]
            },
            {
              "id": "5.1.2b",
              "description": "Interview personnel with responsibility for performing activities in Requirement 5 to verify that roles and responsibilities are assigned as documented and are understood.",
              "reportingInstructions": [
                {
                  "id": "5.1.2b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                  "evidenceReference": "interview"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 5.2,
      "title": "SUBREQ005.2",
      "desc": "Malicious software (malware) is prevented or detected and addressed.",
      "controls": [
        {
          "id": 1,
          "title": "5.2.1",
          "desc": "An anti-malware solution(s) is deployed on all system components, except for those identified in periodic evaluations per Requirement 5.2.3 that concludes the system components are not at risk from malware.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.2.1a",
              "description": "Examine system components to verify that an anti-malware solution(s) is deployed on all system components, except for those determined to not be at risk from malware based on periodic evaluations per Requirement 5.2.3.",
              "reportingInstructions": [
                {
                  "id": "5.2.1a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all system components examined.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.2.1b",
              "description": "For any system components without an anti-malware solution, examine the periodic evaluations to verify the component was evaluated and the evaluation concludes that the component is not at risk from malware.",
              "reportingInstructions": [
                {
                  "id": "5.2.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all periodic evaluations examined.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 2,
          "title": "5.2.2",
          "desc": "The deployed anti-malware solution(s): Detects all known types of malware. Removes, blocks, or contains all known types of malware.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.2.2",
              "description": "Examine vendor documentation and configurations of the anti-malware solution(s) to verify that the solution:     • Detects all known types of malware.                                                                                        • Removes, blocks, or contains all known types of malware",
              "reportingInstructions": [
                {
                  "id": "5.2.2",
                  "description": "Identify the evidence reference number(s) from Section 6 for all vendor documentation examined.",
                  "evidenceReference": "document"
                },
                {
                  "id": "5.2.2",
                  "description": "Identify the evidence reference number(s) from Section 6 for all configurations examined.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 3,
          "title": "5.2.3",
          "desc": "Any system components that are not at risk for malware are evaluated periodically to include the following:\n\u2022 A documented list of all system components not at risk for malware.\n\u2022 Identification and evaluation of evolving malware threats for those system components.\n\u2022 Confirmation whether such system components continue to not require anti-malware protection.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.2.3a",
              "description": "Examine documented policies and procedures to verify that a process is defined for periodic evaluations of any system components that are not at risk for malware that includes all elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.2.3a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all documented policies and procedures.",
                  "evidenceReference": "document"
                }
              ]
            },
            {
              "id": "5.2.3b",
              "description": "Interview personnel to verify that the evaluations include all elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.2.3b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all interviews conducted.",
                  "evidenceReference": "interview"
                }
              ]
            },
            {
              "id": "5.2.3c",
              "description": "Examine the list of system components identified as not at risk of malware and compare to the system components without an anti-malware solution deployed per Requirement 5.2.1 to verify that the system components match for both requirements.",
              "reportingInstructions": [
                {
                  "id": "5.2.3c",
                  "description": "Identify the evidence reference number(s) from Section 6 for all lists of system components examined.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 4,
          "title": "5.2.3.1",
          "desc": "The frequency of periodic evaluations of system components identified as not at risk for malware is defined in the entity\u2019s targeted risk analysis, which is\nperformed according to all elements specified in Requirement 12.3.1.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.2.3.1a",
              "description": "Examine the entity\u2019s targeted risk analysis for the frequency of periodic evaluations of system components identified as not at risk for malware to verify the risk analysis was performed in accordance with all elements specified in Requirement 12.3.1.",
              "reportingInstructions": [
                {
                  "id": "5.2.3.1a",
                  "description": "Identify the evidence reference number(s) from Section 6 for the targeted risk analysis examined.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.2.3.1b",
              "description": "Examine documented results of periodic evaluations of system components identified as not at risk for malware and interview personnel to verify that evaluations are performed at the frequency defined in the entity’s targeted risk analysis performed for this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.2.3.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all documented results of periodic evaluations of system components examined for this testing procedure.",
                  "evidenceReference": "document"
                },
                {
                  "id": "5.2.3.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                  "evidenceReference": "interview"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 5.3,
      "title": "SUBREQ005.3",
      "desc": "Anti-malware mechanisms and processes are active, maintained, and monitored.",
      "controls": [
        {
          "id": 1,
          "title": "5.3.1",
          "desc": "The anti-malware solution(s) is kept current via automatic updates.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.3.1a",
              "description": "Examine anti-malware solution(s) configurations, including any master installation of the software, to verify the solution is configured to perform automatic updates.",
              "reportingInstructions": [
                {
                  "id": "5.3.1a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all anti-malware solution(s) configurations examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.1b",
              "description": "Examine system components and logs, to verify that the anti-malware solution(s) and definitions are current and have been promptly deployed.",
              "reportingInstructions": [
                {
                  "id": "5.3.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all system components examined.",
                  "evidenceReference": "others"
                },
                {
                  "id": "5.3.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all logs examined.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 2,
          "title": "5.3.2",
          "desc": "The anti-malware solution(s): Performs periodic scans and real-time scans OR continuous behavioral analysis.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.3.2a",
              "description": "Examine anti-malware solution(s) configurations, including any master installation of the software, to verify the solution(s) is configured to perform at least one of the elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.2a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all anti-malware solution(s) configurations examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.2b",
              "description": "Examine system components, including all operating system types identified as at risk for malware, to verify the solution(s) is enabled in accordance with at least one of the elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.2b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all system components examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.2c",
              "description": "Examine logs and scan results to verify that the solution(s) is enabled in accordance with at least one of the elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.2c",
                  "description": "Identify the evidence reference number(s) from Section 6 for all logs examined for this testing procedure.",
                  "evidenceReference": "others"
                },
                {
                  "id": "5.3.2c",
                  "description": "Identify the evidence reference number(s) from Section 6 for all scan results examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 3,
          "title": "5.3.2.1",
          "desc": "If periodic malware scans are performed to meet Requirement 5.3.2, the frequency of scans is defined in the entity\u2019s targeted risk analysis, which is\nperformed according to all elements specified in Requirement 12.3.1.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.3.2.1a",
              "description": "Examine the entity\u2019s targeted risk analysis for the frequency of periodic malware scans to verify the risk analysis was performed in accordance with all elements specified in Requirement 12.3.1.",
              "reportingInstructions": [
                {
                  "id": "5.3.2.1a",
                  "description": "Identify the evidence reference number(s) from Section 6 for the risk analysis examined.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.2.1b",
              "description": "Examine documented results of periodic malware scans and interview personnel to verify scans are performed at the frequency defined in the entity\u2019s targeted risk analysis performed for this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.2.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all documented results of periodic malware scans examined for this testing procedure.",
                  "evidenceReference": "document"
                },
                {
                  "id": "5.3.2.1b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all documented results of periodic malware scans examined for this testing procedure.",
                  "evidenceReference": "document"
                }
              ]
            }
          ]
        },
        {
          "id": 4,
          "title": "5.3.3",
          "desc": "For removable electronic media, the anti-malware solution(s):\n\u2022 Performs automatic scans of when the media is inserted, connected, or logically mounted,\nOR\n\u2022 Performs continuous behavioral analysis of systems or processes when the media is inserted, connected, or logically mounted.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.3.3a",
              "description": "Examine anti-malware solution(s) configurations to verify that, for removable electronic media, the solution is configured to perform at least one of the elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.3a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all anti-malware solution(s) configurations examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.3b",
              "description": "Examine system components with removable electronic media connected to verify that the solution(s) is enabled in accordance with at least one of the elements as specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.3b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all system components examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.3c",
              "description": "Examine logs and scan results to verify that the solution(s) is enabled in accordance with at least one of the elements specified in this requirement.",
              "reportingInstructions": [
                {
                  "id": "5.3.3c",
                  "description": "Identify the evidence reference number(s) from Section 6 for all logs examined for this testing procedure.",
                  "evidenceReference": "others"
                },
                {
                  "id": "5.3.3c",
                  "description": "Identify the evidence reference number(s) from Section 6 for all scan results examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 5,
          "title": "5.3.4",
          "desc": "Audit logs for anti-malware are enabled and retained per Requirement 10.5.1.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.3.4",
              "description": "Examine anti-malware solution(s) configurations to verify logs are enabled and retained in accordance with Requirement 10.5.1.",
              "reportingInstructions": [
                {
                  "id": "5.3.4",
                  "description": "Identify the evidence reference number(s) from Section 6 for all anti-malware solution(s) configurations examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        },
        {
          "id": 6,
          "title": "5.3.5",
          "desc": "Anti-malware mechanisms cannot be disabled or altered by users, unless specifically documented, and authorized by management on a case-by-case\nbasis for a limited time period.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.3.5a",
              "description": "Examine anti-malware configurations, to verify that the anti-malware mechanisms cannot be disabled or altered by users.",
              "reportingInstructions": [
                {
                  "id": "5.3.5a",
                  "description": "Identify the evidence reference number(s) from Section 6 for all anti-malware solution configurations examined for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            },
            {
              "id": "5.3.5b",
              "description": "Interview responsible personnel and observe processes to verify that any requests to disable or alter anti-malware mechanisms are specifically documented and authorized by management on a case-by-case basis for a limited time period.",
              "reportingInstructions": [
                {
                  "id": "5.3.5b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                  "evidenceReference": "interview"
                },
                {
                  "id": "5.3.5b",
                  "description": "Identify the evidence reference number(s) from Section 6 for all observation(s) of processes for this testing procedure.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": 5.4,
      "title": "SUBREQ005.4",
      "desc": "Anti-phishing mechanisms protect users against phishing attacks.",
      "controls": [
        {
          "id": 1,
          "title": "5.4.1",
          "desc": "Processes and automated mechanisms are in place to detect and protect personnel against phishing attacks.",
          "assessmentDesc": "Describe why the assessment finding was selected Note: Include all details as noted in the 'Required Reporting' column of the table in Assessment Findings in the ROC Template Instructions *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used",
          "testingProcedures": [
            {
              "id": "5.4.1",
              "description": "Observe implemented processes and examine mechanisms to verify controls are in place to detect and protect personnel against phishing attacks.",
              "reportingInstructions": [
                {
                  "id": "5.4.1",
                  "description": "Identify the evidence reference number(s) from Section 6 for all observation(s) of implemented processes.",
                  "evidenceReference": "others"
                },
                {
                  "id": "5.4.1",
                  "description": "Identify the evidence reference number(s) from Section 6 for all mechanisms examined.",
                  "evidenceReference": "others"
                }
              ]
            }
          ]
        }
      ]
    }
  ]
},
      {
        id: 6,
        reqName: "Req 6",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "6.1.1" },
              { id: 2, title: "6.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "6.2.1" },
              { id: 2, title: "6.2.2" },
              { id: 3, title: "6.2.3" },
              { id: 4, title: "6.2.3.1" },
              { id: 5, title: "6.2.4" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "6.3.1" },
              { id: 2, title: "6.3.2" },
              { id: 3, title: "6.3.3" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "6.4.1" },
              { id: 2, title: "6.4.2" },
              { id: 3, title: "6.4.3" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [
              { id: 1, title: "6.5.1" },
              { id: 2, title: "6.5.2" },
              { id: 3, title: "6.5.3" },
              { id: 4, title: "6.5.4" },
              { id: 5, title: "6.5.5" },
              { id: 6, title: "6.5.6" },
            ],
          },
        ],
      },
      {
        id: 7,
        reqName: "Req 7",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "7.1.1" },
              { id: 2, title: "7.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "7.2.1" },
              { id: 2, title: "7.2.2" },
              { id: 3, title: "7.2.3" },
              { id: 4, title: "7.2.4" },
              { id: 5, title: "7.2.5" },
              { id: 6, title: "7.2.5.1" },
              { id: 7, title: "7.2.6" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "7.3.1" },
              { id: 2, title: "7.3.2" },
              { id: 3, title: "7.3.3" },
            ],
          },
        ],
      },
      {
        id: 8,
        reqName: "Req 8",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "8.1.1" },
              { id: 2, title: "8.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "8.2.1" },
              { id: 2, title: "8.2.2" },
              { id: 3, title: "8.2.3" },
              { id: 4, title: "8.2.4" },
              { id: 5, title: "8.2.5" },
              { id: 6, title: "8.2.6" },
              { id: 7, title: "8.2.7" },
              { id: 8, title: "8.2.8" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "8.3.1" },
              { id: 2, title: "8.3.2" },
              { id: 3, title: "8.3.3" },
              { id: 4, title: "8.3.4" },
              { id: 5, title: "8.3.5" },
              { id: 6, title: "8.3.6" },
              { id: 7, title: "8.3.7" },
              { id: 8, title: "8.3.8" },
              { id: 9, title: "8.3.9" },
              { id: 10, title: "8.3.10" },
              { id: 11, title: "8.3.10.1" },
              { id: 12, title: "8.3.11" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "8.4.1" },
              { id: 2, title: "8.4.2" },
              { id: 3, title: "8.4.3" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [{ id: 1, title: "8.5.1" }],
          },
          {
            id: 6,
            title: "Sub-req 6",
            controls: [
              { id: 1, title: "8.6.1" },
              { id: 2, title: "8.6.2" },
              { id: 3, title: "8.6.3" },
            ],
          },
        ],
      },
      {
        id: 9,
        reqName: "Req 9",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "9.1.1" },
              { id: 2, title: "9.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "9.2.1" },
              { id: 2, title: "9.2.1.1" },
              { id: 3, title: "9.2.2" },
              { id: 4, title: "9.2.3" },
              { id: 5, title: "9.2.4" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "9.3.1" },
              { id: 2, title: "9.3.1.1" },
              { id: 3, title: "9.3.2" },
              { id: 4, title: "9.3.3" },
              { id: 5, title: "9.3.4" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "9.4.1" },
              { id: 2, title: "9.4.1.1" },
              { id: 3, title: "9.4.1.2" },
              { id: 4, title: "9.4.2" },
              { id: 5, title: "9.4.3" },
              { id: 6, title: "9.4.4" },
              { id: 7, title: "9.4.5" },
              { id: 8, title: "9.4.5.1" },
              { id: 9, title: "9.4.6" },
              { id: 10, title: "9.4.7" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [
              { id: 1, title: "9.5.1" },
              { id: 2, title: "9.5.1.1" },
              { id: 3, title: "9.5.1.2" },
              { id: 4, title: "9.5.1.2.1" },
              { id: 5, title: "9.5.1.3" },
            ],
          },
        ],
      },
      {
        id: 10,
        reqName: "Req 10",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "10.1.1" },
              { id: 2, title: "10.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "10.2.1" },
              { id: 2, title: "10.2.1.1" },
              { id: 3, title: "10.2.1.2" },
              { id: 4, title: "10.2.1.3" },
              { id: 5, title: "10.2.1.4" },
              { id: 6, title: "10.2.1.5" },
              { id: 7, title: "10.2.1.6" },
              { id: 8, title: "10.2.1.7" },
              { id: 9, title: "10.2.2" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "10.3.1" },
              { id: 2, title: "10.3.2" },
              { id: 3, title: "10.3.3" },
              { id: 4, title: "10.3.4" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "10.4.1" },
              { id: 2, title: "10.4.1.1" },
              { id: 3, title: "10.4.2" },
              { id: 4, title: "10.4.2.1" },
              { id: 5, title: "10.4.3" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [{ id: 1, title: "10.5.1" }],
          },
          {
            id: 6,
            title: "Sub-req 6",
            controls: [
              { id: 1, title: "10.6.1" },
              { id: 2, title: "10.6.2" },
              { id: 3, title: "10.6.3" },
            ],
          },
          {
            id: 7,
            title: "Sub-req 7",
            controls: [
              { id: 1, title: "10.7.1" },
              { id: 2, title: "10.7.2" },
              { id: 3, title: "10.7.3" },
            ],
          },
        ],
      },
      {
        id: 11,
        reqName: "Req 11",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "11.1.1" },
              { id: 2, title: "11.1.2" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [
              { id: 1, title: "11.2.1" },
              { id: 2, title: "11.2.2" },
            ],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "11.3.1" },
              { id: 2, title: "11.3.1.1" },
              { id: 3, title: "11.3.1.2" },
              { id: 4, title: "11.3.1.3" },
              { id: 5, title: "11.3.2" },
              { id: 6, title: "11.3.2.1" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "11.4.1" },
              { id: 2, title: "11.4.2" },
              { id: 3, title: "11.4.3" },
              { id: 4, title: "11.4.4" },
              { id: 5, title: "11.4.5" },
              { id: 6, title: "11.4.6" },
              { id: 7, title: "11.4.7" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [
              { id: 1, title: "11.5.1" },
              { id: 2, title: "11.5.1.1" },
              { id: 3, title: "11.5.2" },
            ],
          },
          {
            id: 6,
            title: "Sub-req 6",
            controls: [{ id: 1, title: "11.6.1" }],
          },
        ],
      },
      {
        id: 12,
        reqName: "Req 12",
        subReq: [
          {
            id: 1,
            title: "Sub-req 1",
            controls: [
              { id: 1, title: "12.1.1" },
              { id: 2, title: "12.1.2" },
              { id: 3, title: "12.1.3" },
              { id: 4, title: "12.1.4" },
            ],
          },
          {
            id: 2,
            title: "Sub-req 2",
            controls: [{ id: 1, title: "12.2.1" }],
          },
          {
            id: 3,
            title: "Sub-req 3",
            controls: [
              { id: 1, title: "12.3.1" },
              { id: 2, title: "12.3.2" },
              { id: 3, title: "12.3.3" },
              { id: 4, title: "12.3.4" },
            ],
          },
          {
            id: 4,
            title: "Sub-req 4",
            controls: [
              { id: 1, title: "12.4.1" },
              { id: 2, title: "12.4.2" },
              { id: 3, title: "12.4.2.1" },
            ],
          },
          {
            id: 5,
            title: "Sub-req 5",
            controls: [
              { id: 1, title: "12.5.1" },
              { id: 2, title: "12.5.2" },
              { id: 3, title: "12.5.2.1" },
              { id: 4, title: "12.5.3" },
            ],
          },
          {
            id: 6,
            title: "Sub-req 6",
            controls: [
              { id: 1, title: "12.6.1" },
              { id: 2, title: "12.6.2" },
              { id: 3, title: "12.6.3" },
              { id: 4, title: "12.6.3.1" },
              { id: 5, title: "12.6.3.2" },
            ],
          },
          {
            id: 7,
            title: "Sub-req 7",
            controls: [{ id: 1, title: "12.7.1" }],
          },
          {
            id: 8,
            title: "Sub-req 8",
            controls: [
              { id: 1, title: "12.8.1" },
              { id: 2, title: "12.8.2" },
              { id: 3, title: "12.8.3" },
              { id: 4, title: "12.8.4" },
              { id: 5, title: "12.8.5" },
            ],
          },
          {
            id: 9,
            title: "Sub-req 9",
            controls: [
              { id: 1, title: "12.9.1" },
              { id: 2, title: "12.9.2" },
            ],
          },
          {
            id: 10,
            title: "SUBREQ010",
            controls: [
              { id: 1, title: "12.10.1" },
              { id: 2, title: "12.10.2" },
              { id: 3, title: "12.10.3" },
              { id: 4, title: "12.10.4" },
              { id: 5, title: "12.10.4.1" },
              { id: 6, title: "12.10.5" },
              { id: 7, title: "12.10.6" },
              { id: 8, title: "12.10.7" },
            ],
          },
        ],
      },
    ],
  },
  appendix: {
    id: 1,
    title: "Appendix",
    requirements: [
      {
        id: 1,
        reqName: "Appendix-A",
        subReq: [
          {
            id: 1.1,
            title: "Appendix A1 - 1.1 ",
            desc: "Multi-tenant service providers protect and separate all customer environments and data.",
            controls: [
              {
                id: 1,
                title: "A1.1.1",
                desc: "Logical separation is implemented as follows:\n •	The provider cannot access its customers' environments without authorization\n•	Customers cannot access the provider's environment without authorization.\n Note: This requirement is a best practice until 31 March 2025, after which it will be required and must be fully considered during a PCI DSS assessment",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.1.1",
                    description:
                      "Examine documentation and system and network configurations and interview personnel to verify that logical separation is implemented in accordance with all elements specified in this requirement.",
                    reportingInstructions: [
                      {
                        id: "A1.1.1a",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                      {
                        id: "A1.1.1b",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all system and network configurations examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                      {
                        id: "A1.1.1c",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.",
                        evidenceReference: "interview",
                      },
                    ],
                  },
                ],
              },
              {
                id: 2,
                title: "A1.1.2",
                desc: "Controls are implemented such that each customer only has permission to access its own cardholder data and CDE.",
                assessmentDesc:
                  "Describe why the assessment finding was selected.Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.1.2.a",
                    description:
                      "Examine documentation to verify controls are defined such that each customer only has permission to access its own cardholder data and CDE.",
                    reportingInstructions: [
                      {
                        id: "A1.1.2.a",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                    ],
                  },
                  {
                    id: "A1.1.2.b",
                    description:
                      "Examine system configurations to verify that customers have privileges established to only access their own account data and CDE.",
                    reportingInstructions: [
                      {
                        id: "A1.1.2.b",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all system configurations examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                    ],
                  },
                ],
              },
              {
                id: 3,
                title: "A1.1.3",
                desc: "Controls are implemented such that each customer can only access resources allocated to them.",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.1.3",
                    description:
                      "Examine customer privileges to verify each customer can only access resources allocated to them.",
                    reportingInstructions: [
                      {
                        id: "A1.1.3",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all customer privileges examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                    ],
                  },
                ],
              },
              {
                id: 4,
                title: "A1.1.4",
                desc: "The effectiveness of logical separation controls used to separate customer environments is confirmed at least once every six months via penetration testing.Note: This requirement is a best practice until 31 March 2025, after which it will be required and must be fully considered during a PCI DSS assessment.",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.1.4",
                    description:
                      "Examine the results from the most recent penetration test to verify that testing confirmed the effectiveness of logical separation controls used to separate customer environments.",
                    reportingInstructions: [
                      {
                        id: "A1.1.4",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for the results from the most recent penetration test examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                    ],
                  },
                ],
              },
              {
                id: 5,
                title: "A1.2.1",
                desc: "Audit log capability is enabled for each customer's environment that is consistent with PCI DSS Requirement 10, including:\n•	Logs are enabled for common third-party applications.\n•	Logs are active by default.\n•	Logs are available for review only by the owning customer.\n•	Log locations are clearly communicated to the owning customer.\n•	Log data and availability is consistent with PCI DSS Requirement 10.\n",
                assessmentDesc: "Describe why the assessment finding was selected.Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.2.1",
                    description: "Examine documentation and system configuration settings to verify the provider has enabled audit log capability for each customer environment in accordance with all elements specified in this requirement.",
                    reportingInstructions: [
                      { id: "A1.2.1", description: "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.", evidenceReference: "document" },
                      { id: "A1.2.1", description: "Identify the evidence reference number(s) from Section 6 for all system configuration settings examined for this testing procedure.", evidenceReference: "others" },
                    ],
                  },
                ],
              },
              {
                id: 6,
                title: "A1.2.2",
                desc: "Processes or mechanisms are implemented to support and/or facilitate prompt forensic investigations in the event of a suspected or confirmed security incident for any customer.",
                assessmentDesc: "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.2.2",
                    description: "Examine documented procedures to verify that the provider has processes or mechanisms to support and/or facilitate a prompt forensic investigation of related servers in the event of a suspected or confirmed security incident for any customer.",
                    reportingInstructions: [
                      { id: "A1.2.2", description: "Identify the evidence reference number(s) from Section 6 for the documented procedures examined for this testing procedure.", evidenceReference: "document" },
                    ],
                  },
                ],
              },
              {
                id: 7,
                title: "A1.2.3",
                desc: "Processes or mechanisms are implemented for reporting and addressing suspected or confirmed security incidents and vulnerabilities, including:\n•	Customers can securely report security incidents and vulnerabilities to the provider. \n•	The provider addresses and remediates suspected or confirmed security incidents and vulnerabilities according to Requirement 6.3.1.\nNote: This requirement is a best practice until 31 March 2025, after which it will be required and must be fully considered during a PCI DSS assessment.\n",
                assessmentDesc: "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. *As applicable, complete and attach the corresponding documentation (Appendix C, Appendix E, or both) to support the method(s) used.",
                testingProcedures: [
                  {
                    id: "A1.2.3",
                    description: "Examine documented procedures and interview personnel to verify that the provider has a mechanism for reporting and addressing suspected or confirmed security incidents and vulnerabilities, in accordance with all elements specified in this requirement.",
                    reportingInstructions: [
                      { id: "A1.2.3", description: "Identify the evidence reference number(s) from Section 6 for the documented procedures examined for this testing procedure.", evidenceReference: "document" },
                      { id: "A1.2.3", description: "Identify the evidence reference number(s) from Section 6 for all interviews conducted for this testing procedure.", evidenceReference: "interview" },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 2.1,
            title: "Appendix A2 - 2.1 ",
            desc: "POI terminals using SSL and/or early TLS are confirmed as not susceptible to known SSL/TLS exploits.",
            controls: [
              {
                id: 1,
                title: "A2.1.1",
                desc: "Where POS POI terminals at the merchant or payment acceptance location use SSL and/or early TLS, the entity confirms the devices are not susceptible to any known exploits for those protocols.",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. * As applicable, complete and attach Appendix C to support this method.",
                testingProcedures: [
                  {
                    id: "A2.1.1",
                    description:
                      "For POS POI terminals using SSL and/or early TLS, confirm the entity has documentation (for example, vendor documentation, system/network configuration details) that verifies the devices are not susceptible to any known exploits for SSL/early TLS.",
                    reportingInstructions: [
                      {
                        id: "A2.1.1",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                    ],
                  },
                ],
              },
              {
                id: 2,
                title: "A2.1.2",
                desc: "A2.1.2 Additional requirement for service providers only: All service providers with existing connection points to POS POI terminals that use SSL and/or early TLS as defined in A2.1 have a formal Risk Mitigation and Migration Plan in place that includes:\n•	Description of usage, including what data is being transmitted, types and number of systems that use and/or support SSL/early TLS, and type of environment.\n•	Risk-assessment results and risk-reduction controls in place.\n•	Description of processes to monitor for new vulnerabilities associated with SSL/early TLS.\n•	Description of change control processes that are implemented to ensure SSL/early TLS is not implemented into new environments.\n•	Overview of migration project plan to replace SSL/early TLS at a future date.",
                assessmentDesc:
                  "Describe why the assessment finding was selected.Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions.* As applicable, complete and attach Appendix C to support this method.",
                testingProcedures: [
                  {
                    id: "A2.1.2",
                    description:
                      "Additional testing procedure for service provider assessments only: Review the documented Risk Mitigation and Migration Plan to verify it includes all elements specified in this requirement.",
                    reportingInstructions: [
                      {
                        id: "A2.1.2",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for the documented Risk Mitigation and Migration Plan examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                    ],
                  },
                ],
              },
              {
                id: 3,
                title: "A2.1.3",
                desc: "Additional requirement for service providers only: All service providers provide a secure service offering.",
                assessmentDesc:
                  "Describe why the assessment finding was selected. Note: Include all details as noted in the “Required Reporting” column of the table in Assessment Findings in the ROC Template Instructions. * As applicable, complete and attach Appendix C to support this method.",
                testingProcedures: [
                  {
                    id: "A2.1.3",
                    description:
                      "Additional testing procedure for service provider assessments only: Examine system configurations and supporting documentation to verify the service provider offers a secure protocol option for its service.",
                    reportingInstructions: [
                      {
                        id: "A2.1.3",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all system configurations examined for this testing procedure.",
                        evidenceReference: "others",
                      },
                      {
                        id: "A2.1.3",
                        description:
                          "Identify the evidence reference number(s) from Section 6 for all documentation examined for this testing procedure.",
                        evidenceReference: "document",
                      },
                    ],
                  },
                ],
              },
            ],
          },
          {
            id: 3.1,
            title: "Appendix A3",
          },
        ],
      },
      {
        id: 2,
        reqName: "Appendix-B",
      },
      {
        id: 3,
        reqName: "Appendix-C",
      },
      {
        id: 4,
        reqName: "Appendix-D",
      },
      {
        id: 5,
        reqName: "Appendix-E",
      },
    ],
  },
};

export default reqConfig;
