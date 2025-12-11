import React from "react";
import styles from "../../Scoping/components/ScopeDocuments.module.css"
import { useScopeDocument } from "../hooks/useScopeDocuments";
import FeedbackSnackbar from "../../../../../common/ui/FeedbackSnackbar";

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
    setShowSnackbar
  } = useScopeDocument();

  return (
    <div className={styles.container}>
      {/* Snackbar */}
      {showSnackbar && (
        <FeedbackSnackbar
          open={showSnackbar}
          message={snackbarMessage}
          severity="success"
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
              activeTab === heading ? styles.active : ''
            } ${dragOverIndex === index ? styles.dragOver : ''} ${
              draggedIndex === index ? styles.dragging : ''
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
          {/* Inline Text Editor Toolbar */}
          <div className={styles.editorToolbar}>
            <button
              onClick={() => applyFormat('bold')}
              className={`${styles.formatButton} ${styles.bold}`}
              title="Bold"
            >
              B
            </button>
            <button
              onClick={() => applyFormat('italic')}
              className={`${styles.formatButton} ${styles.italic}`}
              title="Italic"
            >
              I
            </button>
            <button
              onClick={() => applyFormat('underline')}
              className={`${styles.formatButton} ${styles.underline}`}
              title="Underline"
            >
              U
            </button>
            <div className={styles.divider} />
            <input
              type="color"
              onChange={(e) => applyFormat('foreColor', e.target.value)}
              className={styles.colorPicker}
              title="Text Color"
            />
          </div>

          <button
            className={styles.aiButton}
            title="Scope prepared by QSA using AI support. Ensure all information is accurate before approving to proceed with the audit."
          >
            <span className={styles.gradientText}>AI-Generated Scope</span>
          </button>

          {/* Fullscreen Toggle Button */}
          <button
            onClick={toggleFullscreen}
            className={styles.fullscreenButton}
            title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
          >
            {isFullscreen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
                className={styles.editableContainer}
                contentEditable={true}
                suppressContentEditableWarning={true}
                onInput={handleContentChange}
                dangerouslySetInnerHTML={{ __html: editorContent || "" }}
              />
              
              <div className={styles.bottomActions}>
                <button className={styles.approvalButton}>Send For Approval</button>
                <button onClick={saveCurrentSubContent} className={styles.saveButton}>
                  Save
                </button>
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              Select a section from the sidebar to view and edit content
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ScopeDocuments;