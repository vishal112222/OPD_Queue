import React from "react";
import styles from "./ScopeDocuments.module.css";
import { useScopeDocument } from "../hooks/useScopeDocuments";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import { DragDropContext, Draggable, Droppable } from "@hello-pangea/dnd";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { ArrowRight } from "lucide-react";

const ScopeDocuments: React.FC = () => {
  const { activeTab, handleTabClick, headings, handleHeadingDragEnd } =
    useScopeDocument();
  const scopeDocumentData = useSelector(
    (state: RootState) => state.projectManagement.ScopeDocument
  );
  const parseScopeDocument = (content: string) => {
    const sections: { [key: string]: string } = {};

    const parts = content.split(/^## /gm);

    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];
      const lines = part.split("\n");
      const title = lines[0].trim();
      const sectionContent = lines.slice(1).join("\n").trim();

      const sectionMapping: { [key: string]: string } = {
        Objective: "Objective",
        "Business Overview": "Business Overview",
        "Cardholder Data Environment": "Cardholder Data Environment",
        "Connected Systems": "Connected Systems",
        "Third-Party Services": "Third Parties",
        "Out-of-Scope Systems": "Out-of-Scope Systems",
        "Data Flows": "Data Flows",
        "Risk Assessment Summary": "Risk Assessment",
      };

      const mappedTitle = sectionMapping[title] || title;
      sections[mappedTitle] = sectionContent;
    }

    return sections;
  };

  const getSections = () => {
    if (!scopeDocumentData || typeof scopeDocumentData !== "string") {
      return {};
    }
    return parseScopeDocument(scopeDocumentData);
  };

  const formatContent = (content: string) => {
    if (!content) return "<p>No content available for this section.</p>";

    return content
      .replace(/### (.*?)(?=\n|$)/g, "<h3>$1</h3>")
      .replace(/## (.*?)(?=\n|$)/g, "<h2>$1</h2>")
      .replace(/# (.*?)(?=\n|$)/g, "<h1>$1</h1>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/- (.*?)(?=\n|$)/g, "<li>$1</li>")
      .replace(/(\n|^)(\s*<li>.*?<\/li>)(?=\n|$)/g, "<ul>$2</ul>")
      .replace(/\n\n/g, "</p><p>")
      .replace(/^\s*/, "<p>")
      .replace(/\s*$/, "</p>");
  };

  const getActiveContent = () => {
    const sections = getSections();
    const content = sections[activeTab];
    return formatContent(content || "");
  };

  return (
    <div className={styles.container}>
      {/* LEFT SIDEBAR */}
      <div className={styles.sidebar}>
        <DragDropContext onDragEnd={handleHeadingDragEnd}>
          <Droppable droppableId="headingsList">
            {(provided) => (
              <div ref={provided.innerRef} {...provided.droppableProps}>
                {headings.map((heading, index) => (
                  <Draggable key={heading} draggableId={heading} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className={`${styles.sidebarItem} ${
                          activeTab === heading ? styles.active : ""
                        } ${snapshot.isDragging ? styles.dragging : ""}`}
                        onClick={() => handleTabClick(heading)}
                        style={{
                          ...provided.draggableProps.style,
                          touchAction: "none",
                        }}
                      >
                        <span className={styles.headingNumber}>
                          {index + 1}.
                        </span>

                        <span className={styles.headingLabel}>{heading}</span>

                        <span
                          className={styles.dragIcon}
                          {...provided.dragHandleProps}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <DragIndicatorIcon fontSize="small" />
                        </span>
                      </div>
                    )}
                  </Draggable>
                ))}

                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

      {/* RIGHT CONTENT AREA */}
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <span className={styles.reviewBadge}>Review-mode</span>
          <button
            className={styles.aiButton}
            title="Scope prepared by QSA using AI support. Ensure all information is accurate before approving to proceed with the audit."
          >
            <span className={styles.gradientText}>AI-Generated Scope </span>
          </button>
        </div>

        <div className={styles.contentCard}>
           <h2 className={styles.sectionTitle}>{activeTab}</h2>
          <div
            className={styles.documentContent}
            dangerouslySetInnerHTML={{ __html: getActiveContent() }}
          />
        </div>

        <div className={styles.footerButtons}>
          <label className={styles.radioWrapper}>
            <input
              type="radio"
              name="approval"
              value="approve"
              className={styles.radioInput}
            />
            <span>Approve</span>
          </label>

          <label className={styles.radioWrapper}>
            <input
              type="radio"
              name="approval"
              value="reject"
              className={styles.radioInput}
            />
            <span>Reject</span>
          </label>

          <PrimaryButton
            children="Send"
            className={styles.sendButton}
            endIcon={<ArrowRight />}
          />
        </div>
      </div>
    </div>
  );
};

export default ScopeDocuments;
