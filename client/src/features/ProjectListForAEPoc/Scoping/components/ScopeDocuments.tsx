import React from "react";
import styles from "./ScopeDocuments.module.css";
import { useScopeDocument } from "../hooks/useScopeDocuments";
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { ArrowRight } from "lucide-react";

const ScopeDocuments: React.FC = () => {
  const {
    activeTab,
    headings,
    handleTabClick,
    extractHtml,
    getSectionContent,
  } = useScopeDocument();

  const scopeDocumentState = useSelector(
    (state: RootState) => state.projectView.selectedProject?.ScopeDocument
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
            <input type="radio" name="approval" value="approve" />
            <span>Approve</span>
          </label>

          <label className={styles.radioWrapper}>
            <input type="radio" name="approval" value="reject" />
            <span>Reject</span>
          </label>

          <PrimaryButton className={styles.sendButton} endIcon={<ArrowRight />}>
            Send
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
};

export default ScopeDocuments;
