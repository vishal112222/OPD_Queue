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
import { useScopingGraph, ScopeQuestion } from "../hooks/useScopingGraph";

const ScopeGraph = () => {
  const {
    selectedNode,
    expandedNodes,
    zoom,
    viewMode,
    dragOffset,
    questionsData,
    positions,
    circularReferences,
    setSelectedNode,
    setViewMode,
    zoomIn,
    zoomOut,
    resetView,
    findNextQuestion,
    toggleExpanded,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
  } = useScopingGraph();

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

  const renderFlowChart = () => {
    const connections: JSX.Element[] = [];
    const nodes: JSX.Element[] = [];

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
            onClick={() => setSelectedNode(questionId || null)}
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
      question: ScopeQuestion,
      level = 0,
      visited = new Set<string>()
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
            onClick={() => setSelectedNode(question._id || null)}
          >
            {hasChildren && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  if (question._id) {
                    toggleExpanded(question._id);
                  }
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
                      {Array.from(circularReferences).map((ref: string) => (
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
