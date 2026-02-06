import React from "react";
import styles from "./ScopeDocuments.module.css";
import { useScopeDocument } from "../hooks/useScopeDocuments";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { ArrowRight } from "lucide-react";
import FeedbackSnackbar from "../../../../common/ui/FeedbackSnackbar";

const ScopeDocuments: React.FC = () => {
  const {
    activeTab,
    headings,
    handleTabClick,
    extractHtml,
    getSectionContent,
    approvalStatus,
    setApprovalStatus,
    handleSend,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    snackbarSeverity,
  } = useScopeDocument();

  const scopeDocumentState = useSelector(
    (state: RootState) => state.projectView.selectedProject?.ScopeDocument
  );

  const scopeDocStatus = useSelector(
    (state: RootState) => state.projectView.selectedProject?.scopeDocStatus
  );

  const scopeHtml = extractHtml(scopeDocumentState);

  return (
    <div className={styles.container}>
      {/* LEFT SIDEBAR */}
      <div className={styles.sidebar}>
        {headings.map((heading, index) => (
          <div
            key={heading}
            className={`${styles.sidebarItem} ${
              activeTab === heading ? styles.active : ""
            }`}
            onClick={() => handleTabClick(heading)}
          >
            <span className={styles.headingNumber}>{index + 1}.</span>
            <span className={styles.headingLabel}>{heading}</span>
          </div>
        ))}
      </div>

      {/* RIGHT CONTENT */}
      <div className={styles.content}>
        <div className={styles.headerRow}>
          <span className={styles.reviewBadge}>Review mode</span>
          <button className={styles.aiButton}>
            <span className={styles.gradientText}>AI-Generated Scope</span>
          </button>
        </div>

        <div className={styles.contentCard}>
          <h2 className={styles.sectionTitle}>{activeTab}</h2>

          {/* ✅ READ-ONLY HTML RENDER */}
          <div
            className={styles.documentContent}
            dangerouslySetInnerHTML={{
              __html: getSectionContent(scopeHtml, activeTab),
            }}
          />
        </div>

        {/* FOOTER */}
        <div className={styles.footerButtons}>
          <label className={styles.radioWrapper}>
            <input
              type="radio"
              name="approval"
              value="approve"
              checked={approvalStatus === "approved"}
              onChange={() => setApprovalStatus("approved")}
              disabled={scopeDocStatus === "approved" || !scopeDocumentState} 
            />
            <span>Approve</span>
          </label>

          <label className={styles.radioWrapper}>
            <input
              type="radio"
              name="approval"
              value="reject"
              checked={approvalStatus === "rejected"}
              onChange={() => setApprovalStatus("rejected")}
              disabled={scopeDocStatus === "approved" || !scopeDocumentState} 
              />
            <span>Reject</span>
          </label>

          <PrimaryButton
            className={styles.sendButton}
            endIcon={<ArrowRight />}
            onClick={handleSend}
            disabled={scopeDocStatus === "approved" || !scopeDocumentState} 
          >
            Send
          </PrimaryButton>

          <FeedbackSnackbar
            open={snackbarOpen}
            message={snackbarMessage}
            severity={snackbarSeverity}
            onClose={() => setSnackbarOpen(false)}
          />
        </div>
      </div>
    </div>
  );
};

export default ScopeDocuments;
