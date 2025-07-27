import { useState, useMemo } from "react";
import {
  ChevronDown,
  ChevronRight,
  FileText,
  Upload,
  MessageSquare,
  ArrowRight,
  RotateCcw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import styles from "./BranchingLogicGraph.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { Question } from "../../../../../redux/qstnrQuestion";

const ScopeGraph = () => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);
  const [expandedNodes, setExpandedNodes] = useState(new Set());
  const [zoom, setZoom] = useState(1);
  const [viewMode, setViewMode] = useState("tree");
  const [dragOffset, setDragOffset] = useState({ x: 50, y: 50 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const zoomIn = () => setZoom((z) => Math.min(z + 0.1, 2));
  const zoomOut = () => setZoom((z) => Math.max(z - 0.1, 0.3));
  const resetView = () => {
    setZoom(1);
    setDragOffset({ x: 50, y: 50 });
  };

  // Complex branching data with multiple paths and circular references
  const questionsData = [
    {
      _id: "start_question",
      type: "multiple_choice",
      text: "What kind of business do you have?",
      choices: [{ value: "Online" }, { value: "Hybrid" }, { value: "Offline" }],
      userResponse: "Hybrid",
      branchingLogic: [
        {
          conditions: [
            {
              questionId: "start_question",
              operator: "EQUALS",
              value: ["Online"],
            },
          ],
          next: "online_branch_1",
        },
        {
          conditions: [
            {
              questionId: "start_question",
              operator: "EQUALS",
              value: ["Hybrid"],
            },
          ],
          next: "hybrid_branch_1",
        },
        {
          conditions: [
            {
              questionId: "start_question",
              operator: "EQUALS",
              value: ["Offline"],
            },
          ],
          next: "offline_branch_1",
        },
      ],
    },
    {
      _id: "online_branch_1",
      type: "single_choice",
      text: "Do you have an e-commerce platform?",
      choices: [{ value: "Yes" }, { value: "No" }],
      userResponse: "",
      branchingLogic: [
        {
          conditions: [
            {
              questionId: "online_branch_1",
              operator: "EQUALS",
              value: ["Yes"],
            },
          ],
          next: "ecommerce_details",
        },
        {
          conditions: [
            {
              questionId: "online_branch_1",
              operator: "EQUALS",
              value: ["No"],
            },
          ],
          next: "website_question",
        },
      ],
    },
    {
      _id: "hybrid_branch_1",
      type: "single_choice",
      text: "Do you have anti-virus certificate?",
      choices: [{ value: "Yes" }, { value: "No" }],
      userResponse: "Yes",
      branchingLogic: [
        {
          conditions: [
            {
              questionId: "hybrid_branch_1",
              operator: "EQUALS",
              value: ["Yes"],
            },
          ],
          next: "certificate_upload",
        },
        {
          conditions: [
            {
              questionId: "hybrid_branch_1",
              operator: "EQUALS",
              value: ["No"],
            },
          ],
          next: "security_question",
        },
      ],
    },
    {
      _id: "offline_branch_1",
      type: "single_choice",
      text: "Do you have a physical store?",
      choices: [{ value: "Yes" }, { value: "No" }],
      userResponse: "",
      branchingLogic: [
        {
          conditions: [
            {
              questionId: "offline_branch_1",
              operator: "EQUALS",
              value: ["Yes"],
            },
          ],
          next: "store_details",
        },
        {
          conditions: [
            {
              questionId: "offline_branch_1",
              operator: "EQUALS",
              value: ["No"],
            },
          ],
          next: "start_question", // Circular reference
        },
      ],
    },
    {
      _id: "ecommerce_details",
      type: "short_text",
      text: "Please provide your e-commerce platform details",
      choices: [],
      userResponse: "",
      alwaysGoTo: "final_step",
      branchingLogic: [],
    },
    {
      _id: "website_question",
      type: "single_choice",
      text: "Do you plan to create a website?",
      choices: [{ value: "Yes" }, { value: "No" }],
      userResponse: "",
      branchingLogic: [
        {
          conditions: [
            {
              questionId: "website_question",
              operator: "EQUALS",
              value: ["Yes"],
            },
          ],
          next: "website_details",
        },
        {
          conditions: [
            {
              questionId: "website_question",
              operator: "EQUALS",
              value: ["No"],
            },
          ],
          next: "final_step",
        },
      ],
    },
    {
      _id: "certificate_upload",
      type: "file_type",
      text: "Upload your anti-virus certificate",
      choices: [],
      userResponse: "certificate.pdf",
      alwaysGoTo: "additional_info",
      branchingLogic: [],
    },
    {
      _id: "security_question",
      type: "multiple_choice",
      text: "What security measures do you have?",
      choices: [
        { value: "Firewall" },
        { value: "VPN" },
        { value: "Encryption" },
        { value: "None" },
      ],
      userResponse: "",
      branchingLogic: [
        {
          conditions: [
            {
              questionId: "security_question",
              operator: "CONTAINS",
              value: ["None"],
            },
          ],
          next: "security_recommendation",
        },
        {
          conditions: [
            {
              questionId: "security_question",
              operator: "NOT_CONTAINS",
              value: ["None"],
            },
          ],
          next: "additional_info",
        },
      ],
    },
    {
      _id: "store_details",
      type: "short_text",
      text: "Provide your store address and details",
      choices: [],
      userResponse: "",
      alwaysGoTo: "final_step",
      branchingLogic: [],
    },
    {
      _id: "website_details",
      type: "short_text",
      text: "Describe your website requirements",
      choices: [],
      userResponse: "",
      alwaysGoTo: "final_step",
      branchingLogic: [],
    },
    {
      _id: "additional_info",
      type: "short_text",
      text: "Any additional information?",
      choices: [],
      userResponse: "",
      alwaysGoTo: "final_step",
      branchingLogic: [],
    },
    {
      _id: "security_recommendation",
      type: "short_text",
      text: "We recommend implementing security measures. Please provide your plan.",
      choices: [],
      userResponse: "",
      alwaysGoTo: "final_step",
      branchingLogic: [],
    },
    {
      _id: "final_step",
      type: "short_text",
      text: "Thank you for completing the questionnaire!",
      choices: [],
      userResponse: "",
      branchingLogic: [],
    },
  ];

  const getQuestionIcon = (type: string) => {
    switch (type) {
      case "file_type":
        return <Upload className="w-4 h-4" />;
      case "short_text":
        return <FileText className="w-4 h-4" />;
      default:
        return <MessageSquare className="w-4 h-4" />;
    }
  };

  const getQuestionColorClass = (type: string) => {
    switch (type) {
      case "multiple_choice":
        return styles.multipleChoice;
      case "single_choice":
        return styles.singleChoice;
      case "file_type":
        return styles.fileType;
      case "short_text":
        return styles.shortText;
      default:
        return styles.defaultType;
    }
  };

  // Improved algorithm to handle complex branching with circular reference detection
  const calculatePositions = useMemo(() => {
    const positions = new Map();
    const processedNodes = new Set();
    const nodesByLevel = new Map();
    const circularReferences = new Set();
    let maxLevel = 0;

    const findQuestion = (id: string) =>
      questionsData.find((q) => q._id === id);

    const processNode = (
      questionId: string,
      level = 0,
      visited = new Set<string>(),
      path: string[] = []
    ) => {
      if (visited.has(questionId)) {
        // Detected circular reference
        circularReferences.add(`${path[path.length - 1]}->${questionId}`);
        return;
      }

      if (processedNodes.has(questionId)) {
        return;
      }

      const question = findQuestion(questionId);
      if (!question) return;

      visited.add(questionId);
      processedNodes.add(questionId);
      path.push(questionId);

      // Calculate position for this node
      if (!nodesByLevel.has(level)) {
        nodesByLevel.set(level, []);
      }
      nodesByLevel.get(level).push(questionId);

      maxLevel = Math.max(maxLevel, level);

      // Process all possible next nodes
      const nextNodes = [];

      // Handle branching logic
      if (question.branchingLogic && question.branchingLogic.length > 0) {
        question.branchingLogic.forEach((branch) => {
          if (branch.next) {
            nextNodes.push({
              id: branch.next,
              condition: branch.conditions?.[0]?.value?.join(", ") || "Default",
            });
          }
        });
      }

      // Handle alwaysGoTo
      if (question.alwaysGoTo) {
        nextNodes.push({
          id: question.alwaysGoTo,
          condition: "Always",
        });
      }

      // Process next nodes
      nextNodes.forEach(({ id: nextId }) => {
        processNode(nextId, level + 1, new Set(visited), [...path]);
      });

      visited.delete(questionId);
      path.pop();
    };

    // Start processing from the first question
    if (questionsData.length > 0) {
      processNode(questionsData[0]._id);
    }

    // Calculate actual positions
    const horizontalSpacing = 350;
    const verticalSpacing = 150;

    nodesByLevel.forEach((nodes, level) => {
      nodes.forEach((nodeId: string, index: number) => {
        const totalNodesAtLevel = nodes.length;
        const startY = (-(totalNodesAtLevel - 1) * verticalSpacing) / 2;

        positions.set(nodeId, {
          x: level * horizontalSpacing,
          y: startY + index * verticalSpacing,
          level,
        });
      });
    });

    return { positions, circularReferences };
  }, [questionsData]);

  const { positions, circularReferences } = calculatePositions;

  const renderConnection = (
    startPos: { x: number; y: number },
    endPos: { x: number; y: number },
    condition = "",
    isCircular = false
  ) => {
    const startX = startPos.x + 300;
    const startY = startPos.y + 50;
    const endX = endPos.x;
    const endY = endPos.y + 50;

    let path;
    if (isCircular) {
      // Create a curved path for circular references
      const midX = startX + 100;
      const midY = Math.min(startY, endY) - 100;
      path = `M${startX},${startY} Q${midX},${midY} ${endX},${endY}`;
    } else {
      // Normal curved connection
      const controlX1 = startX + 75;
      const controlX2 = endX - 75;
      path = `M${startX},${startY} C${controlX1},${startY} ${controlX2},${endY} ${endX},${endY}`;
    }

    return (
      <g key={`${startPos.x}-${startPos.y}-${endPos.x}-${endPos.y}`}>
        <path
          d={path}
          fill="none"
          stroke={isCircular ? "#ef4444" : "#6b7280"}
          strokeWidth="2"
          strokeDasharray={isCircular ? "5,5" : "none"}
          markerEnd="url(#arrowhead)"
        />
        {condition && (
          <text
            x={(startX + endX) / 2}
            y={(startY + endY) / 2 - 10}
            className={styles.conditionLabel}
            textAnchor="middle"
          >
            {condition}
          </text>
        )}
      </g>
    );
  };

  const findNextQuestion = (questionId: string) => {
    return questionsData.find((q) => q._id === questionId);
  };

  const toggleExpanded = (nodeId: string) => {
    const newExpanded = new Set(expandedNodes);
    if (newExpanded.has(nodeId)) {
      newExpanded.delete(nodeId);
    } else {
      newExpanded.add(nodeId);
    }
    setExpandedNodes(newExpanded);
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (viewMode === "flowchart") {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - dragOffset.x,
        y: e.clientY - dragOffset.y,
      });
    }
  };

  const handleMouseMove = (e) => {
    if (isDragging && viewMode === "flowchart") {
      setDragOffset({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const renderFlowChart = () => {
    const connections: JSX.Element[] = [];
    const nodes = [];

    // Create all connections
    questionsData.forEach((question) => {
      const startPos = positions.get(question._id);
      if (!startPos) return;

      // Handle branching logic connections
      if (question.branchingLogic && question.branchingLogic.length > 0) {
        question.branchingLogic.forEach((branch) => {
          if (branch.next) {
            const endPos = positions.get(branch.next);
            if (endPos) {
              const condition =
                branch.conditions?.[0]?.value?.join(", ") || "Default";
              const isCircular = circularReferences.has(
                `${question._id}->${branch.next}`
              );
              connections.push(
                renderConnection(startPos, endPos, condition, isCircular)
              );
            }
          }
        });
      }

      // Handle alwaysGoTo connections
      if (question.alwaysGoTo) {
        const endPos = positions.get(question.alwaysGoTo);
        if (endPos) {
          const isCircular = circularReferences.has(
            `${question._id}->${question.alwaysGoTo}`
          );
          connections.push(
            renderConnection(startPos, endPos, "Always", isCircular)
          );
        }
      }
    });

    // Create all nodes
    Array.from(positions.entries()).forEach(([questionId, pos]) => {
      const question = questionsData.find((q) => q._id === questionId);
      if (!question) return;

      nodes.push(
        <foreignObject
          key={questionId}
          x={pos.x}
          y={pos.y}
          width="300"
          height="500"
        >
          <div
            className={`${styles.questionNode} ${getQuestionColorClass(
              question.type
            )} ${
              selectedNode === questionId ? styles.questionNodeSelected : ""
            }`}
            onClick={() => setSelectedNode(questionId)}
          >
            <div className={styles.questionNodeHeader}>
              {getQuestionIcon(question.type)}
              <span className={styles.questionType}>{question.type}</span>
            </div>
            <div className={styles.questionText}>{question.text}</div>
            {question.userResponse && (
              <div className={styles.userResponse}>
                Response: {question.userResponse}
              </div>
            )}
          </div>
        </foreignObject>
      );
    });

    return [...connections, ...nodes];
  };

  const renderTreeView = () => {
    const renderQuestion = (
      question: Question,
      level = 0,
      visited = new Set()
    ) => {
      if (visited.has(question._id)) {
        return (
          <div
            key={`${question._id}-circular`}
            className={styles.circularReference}
          >
            <ArrowRight className="w-4 h-4" />
            <span>Circular reference to: {question.text}</span>
          </div>
        );
      }

      const isExpanded = expandedNodes.has(question._id);
      const hasChildren =
        (question.branchingLogic && question.branchingLogic.length > 0) ||
        question.alwaysGoTo;

      const newVisited = new Set(visited);
      newVisited.add(question._id);

      return (
        <div key={question._id} className={styles.treeNode}>
          <div
            className={`${styles.treeNodeContent} ${getQuestionColorClass(
              question.type
            )} ${
              selectedNode === question._id ? styles.questionNodeSelected : ""
            }`}
            style={{ marginLeft: `${level * 20}px` }}
            onClick={() => setSelectedNode(question._id)}
          >
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleExpanded(question._id);
                }}
                className={styles.expandButton}
              >
                {isExpanded ? (
                  <ChevronDown className="w-4 h-4" />
                ) : (
                  <ChevronRight className="w-4 h-4" />
                )}
              </button>
            )}
            {!hasChildren && <div className={styles.spacer}></div>}

            <div className={styles.treeNodeInfo}>
              {getQuestionIcon(question.type)}
              <span className={styles.questionType}>{question.type}</span>
            </div>

            <div className={styles.treeNodeMain}>
              <div className={styles.nodeTitle}>{question.text}</div>
              {question.userResponse && (
                <div className={styles.nodeResponse}>
                  Response: {question.userResponse}
                </div>
              )}
            </div>
          </div>

          {isExpanded && hasChildren && (
            <div className={styles.treeChildren}>
              {question.branchingLogic?.map((branch, idx) => {
                if (branch.next) {
                  const nextQuestion = findNextQuestion(branch.next);
                  if (nextQuestion) {
                    return (
                      <div key={idx} className={styles.treeBranch}>
                        <div className={styles.conditionInfo}>
                          <ArrowRight className="w-3 h-3" />
                          Condition:{" "}
                          {branch.conditions?.[0]?.value?.join(", ") ||
                            "Always"}
                        </div>
                        {renderQuestion(nextQuestion, level + 1, newVisited)}
                      </div>
                    );
                  }
                }
                return null;
              })}

              {question.alwaysGoTo && (
                <div className={styles.treeBranch}>
                  <div className={styles.conditionInfo}>
                    <ArrowRight className="w-3 h-3" />
                    Always go to:
                  </div>
                  {(() => {
                    const nextQuestion = findNextQuestion(question.alwaysGoTo);
                    return nextQuestion
                      ? renderQuestion(nextQuestion, level + 1, newVisited)
                      : null;
                  })()}
                </div>
              )}
            </div>
          )}
        </div>
      );
    };

    return questionsData.length > 0 ? renderQuestion(questionsData[0]) : null;
  };

  return (
    <div className={styles.container}>
      <div className={styles.maxWidthContainer}>
        <div className={styles.header}>
          <div className={styles.buttonGroup}>
            <PrimaryButton
              children={"Tree View"}
              onClick={() => setViewMode("tree")}
              className={`${styles.viewButton} ${
                viewMode === "tree" ? styles.active : ""
              }`}
            />

            <PrimaryButton
              children={"Flow Chart"}
              onClick={() => setViewMode("flowchart")}
              className={`${styles.viewButton} ${
                viewMode === "flowchart" ? styles.active : ""
              }`}
            />
          </div>

          {viewMode === "flowchart" && (
            <div className={styles.controls}>
              <div className={styles.zoomControls}>
                <button onClick={zoomOut} className={styles.zoomButton}>
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className={styles.zoomLevel}>
                  {Math.round(zoom * 100)}%
                </span>
                <button onClick={zoomIn} className={styles.zoomButton}>
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button onClick={resetView} className={styles.resetButton}>
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        <div className={styles.mainContent}>
          <div className={styles.leftPanel}>
            {viewMode === "tree" ? (
              <div>
                {/* <h2 className={styles.sectionTitle}>
                  Question Flow (Tree View)
                </h2> */}
                <div className={styles.treeContainer}>{renderTreeView()}</div>
              </div>
            ) : (
              <div>
                {/* <h2 className={styles.sectionTitle}>
                  Question Flow (Chart View)
                </h2> */}
                <div
                  className={styles.chartWrapper}
                  onMouseDown={handleMouseDown}
                  onMouseMove={handleMouseMove}
                  onMouseUp={handleMouseUp}
                  onMouseLeave={handleMouseUp}
                >
                  <svg
                    width="100%"
                    height="900"
                    className={styles.chartContainer}
                  >
                    <defs>
                      <marker
                        id="arrowhead"
                        markerWidth="10"
                        markerHeight="7"
                        refX="9"
                        refY="3.5"
                        orient="auto"
                      >
                        <polygon points="0 0, 10 3.5, 0 7" fill="#6b7280" />
                      </marker>
                    </defs>

                    <g
                      transform={`translate(${dragOffset.x}, ${dragOffset.y}) scale(${zoom})`}
                    >
                      {renderFlowChart()}
                    </g>
                  </svg>
                </div>

                {circularReferences.size > 0 && (
                  <div className={styles.circularWarning}>
                    <strong>Circular References Detected:</strong>
                    <ul>
                      {Array.from(circularReferences).map((ref) => (
                        <li key={ref}>{ref}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScopeGraph;
