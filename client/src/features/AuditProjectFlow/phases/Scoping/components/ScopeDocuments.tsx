import React, { useRef, useState } from "react";
import styles from "../../Scoping/components/ScopeDocuments.module.css";
import { useScopeDocument } from "../hooks/useScopeDocuments";
import FeedbackSnackbar from "../../../../../common/ui/FeedbackSnackbar";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";

const ScopeDocuments: React.FC = () => {
  const {
    activeTab,
    handleTabClick,
    items,
    editorContent,
    applyFormat,
    draggedIndex,
    dragOverIndex,
    isFullscreen,
    handleContentChange,
    toggleFullscreen,
    handleDrop,
    handleDragStart,
    handleDragOver,
    saveCurrentSubContent,
    showSnackbar,
    snackbarMessage,
    snackbarSeverity,
    setShowSnackbar,
    genrateReport,
    uploadedDocs,
    isLoadingReport,
    scopeDocumentData,
    updateStatus,
    statusLabelMap,
    statusClassMap,
    scopeStatus,
    scopeExists,
    setSnackbarMessage,
  } = useScopeDocument();

  const colorInputRef = useRef<HTMLInputElement | null>(null);
  const [color, setColor] = useState<string>("#000000");
  const savedRangeRef = useRef<Range | null>(null);
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  const handleColorChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setColor(val);
    // Restore previous selection (if any) before applying color
    const sel = document.getSelection();
    if (savedRangeRef.current && sel) {
      sel.removeAllRanges();
      sel.addRange(savedRangeRef.current);
    }
    applyFormat("foreColor", val);
  };

  const saveSelection = () => {
    const sel = document.getSelection();
    if (sel && sel.rangeCount > 0) {
      try {
        savedRangeRef.current = sel.getRangeAt(0).cloneRange();
      } catch {
        savedRangeRef.current = null;
      }
    } else {
      savedRangeRef.current = null;
    }
  };

  // update format button states based on selection/caret
  const updateFormatStates = () => {
    try {
      setIsBold(
        Boolean(
          document.queryCommandState && document.queryCommandState("bold"),
        ),
      );
      setIsItalic(
        Boolean(
          document.queryCommandState && document.queryCommandState("italic"),
        ),
      );
      setIsUnderline(
        Boolean(
          document.queryCommandState && document.queryCommandState("underline"),
        ),
      );
    } catch {
      // ignore
    }
  };

  React.useEffect(() => {
    document.addEventListener("selectionchange", updateFormatStates);
    // initialize
    updateFormatStates();
    return () =>
      document.removeEventListener("selectionchange", updateFormatStates);
  }, []);

  const isReadOnly = scopeStatus === "approved";

  return (
    <div className={styles.container}>
      {/* Snackbar */}
      {showSnackbar && (
        <FeedbackSnackbar
          open={showSnackbar}
          message={snackbarMessage}
          severity={snackbarSeverity}
          onClose={() => setShowSnackbar(false)}
        />
      )}

      {/* Sidebar */}
      <div className={styles.sidebar}>
        {items.map((heading, index) => (
          <div
            key={heading}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onClick={() => handleTabClick(heading)}
            className={`${styles.sidebarItem} ${
              activeTab === heading ? styles.active : ""
            } ${dragOverIndex === index ? styles.dragOver : ""} ${
              draggedIndex === index ? styles.dragging : ""
            }`}
          >
            <span className={styles.sidebarItemText}>{heading}</span>
            <span className={styles.dragHandle}>⋮⋮</span>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div className={styles.mainContent}>
        <div className={styles.toolbar}>
          {/* Generate Report Button */}
          {uploadedDocs.length > 0 && (
            <div className={styles.generateButtonWrapper}>
              <PrimaryButton
                children={
                  isLoadingReport ? "Generating..." : "Generate Scope Document"
                }
                onClick={genrateReport}
                disabled={isLoadingReport || isReadOnly}
              />
              {isLoadingReport && <span className={styles.loader} />}
            </div>
          )}

          {/* Inline Text Editor Toolbar */}
          <div className={styles.editorToolbar}>
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (isReadOnly) return;
                applyFormat("bold");
                // update state after exec
                setTimeout(
                  () => setIsBold(document.queryCommandState("bold")),
                  0,
                );
              }}
              className={`${styles.formatButton} ${
                isBold ? styles.active : ""
              }`}
              title="Bold"
            >
              B
            </button>
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (isReadOnly) return;
                applyFormat("italic");
                setTimeout(
                  () => setIsItalic(document.queryCommandState("italic")),
                  0,
                );
              }}
              className={`${styles.formatButton} ${
                isItalic ? styles.active : ""
              }`}
              title="Italic"
            >
              I
            </button>
            <button
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                if (isReadOnly) return;
                applyFormat("underline");
                setTimeout(
                  () => setIsUnderline(document.queryCommandState("underline")),
                  0,
                );
              }}
              className={`${styles.formatButton} ${
                isUnderline ? styles.active : ""
              }`}
              title="Underline"
            >
              U
            </button>
            <div className={styles.divider} />
            <div
              className={styles.colorControlWrapper}
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
              }}
            >
              <input
                type="color"
                disabled={isReadOnly}
                ref={colorInputRef}
                onChange={handleColorChange}
                className={styles.colorPicker}
                title="Text Color"
                // keep input visible to browser but overlayed (opacity 0) so picker anchors correctly
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  opacity: 0,
                  cursor: "pointer",
                }}
              />
              <button
                type="button"
                className={styles.colorControl}
                title="Text Color"
                onMouseDown={(e) => e.preventDefault()}
              >
                <span className={styles.colorLetter} style={{ color }}>
                  {"A"}
                </span>
                <span
                  className={styles.colorSwatch}
                  style={{ backgroundColor: color }}
                />
              </button>
            </div>
          </div>

          <button
            className={styles.aiButton}
            title="Scope prepared by QSA using AI support. Ensure all information is accurate before approving to proceed with the audit."
          >
            <span className={styles.gradientText}>AI-Generated Scope</span>
          </button>

          {/* Fullscreen Toggle Button */}
          <span className={`${styles.status} ${statusClassMap[scopeStatus]}`}>
            {statusLabelMap[scopeStatus]}
          </span>
          <button
            onClick={toggleFullscreen}
            className={styles.fullscreenButton}
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
              </svg>
            )}
          </button>
        </div>

        <div className={styles.contentArea}>
          {activeTab ? (
            <>
              <h2 className={styles.contentTitle}>{activeTab}</h2>
              <div
                key={activeTab}
                className={styles.editableContainer}
                contentEditable={!isReadOnly}
                suppressContentEditableWarning={true}
                onInput={handleContentChange}
                dangerouslySetInnerHTML={{ __html: editorContent || "" }}
              />

              {!isReadOnly && (
                <div className={styles.bottomActions}>
                  <button
                    className={styles.approvalButton}
                    onClick={() => {
                      if (isReadOnly) {
                        setSnackbarMessage(
                          "This document is already approved and cannot be changed.",
                        );
                        setShowSnackbar(true);
                        return;
                      }

                      if (!scopeExists) {
                        setSnackbarMessage(
                          "Generate the scope document before sending for approval.",
                        );
                        setShowSnackbar(true);
                        return;
                      }

                      updateStatus("pending");
                    }}
                  >
                    Send For Approval
                  </button>

                  <button
                    onClick={saveCurrentSubContent}
                    className={styles.saveButton}
                    disabled={isReadOnly}
                  >
                    Save
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className={styles.emptyState}>
              {!scopeDocumentData ? (
                <div>
                  <p>No scope document generated yet</p>
                  <p className={styles.emptyStateHint}>
                    Generate a scope document to get started
                  </p>
                </div>
              ) : (
                <p>
                  Select a section from the sidebar to view and edit content
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScopeDocuments;
