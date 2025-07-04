import React from "react";
import styles from "./ScopeDocuments.module.css";
import { useScopeDocument } from "../hooks/useScopeDocuments";
import { useSelector } from "react-redux";
import { RootState } from "../../../../../redux/store";

const ScopeDocuments: React.FC = () => {
  const { activeTab, handleTabClick, headings} = useScopeDocument();
  const object = useSelector((state: RootState) => state.projectManagement.ScopeDocument) ||{};


  // Function to convert markdown-like text to HTML
  const formatContent = (content: string) => {
    return content
      .replace(/### (.*?)(?=\n|$)/g, '<h3>$1</h3>')
      .replace(/## (.*?)(?=\n|$)/g, '<h2>$1</h2>')
      .replace(/# (.*?)(?=\n|$)/g, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/- (.*?)(?=\n|$)/g, '<li>$1</li>')
      .replace(/(\n|^)(\s*<li>.*?<\/li>)(?=\n|$)/g, '<ul>$2</ul>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^\s*/, '<p>')
      .replace(/\s*$/, '</p>');
  };

  // Get the content for the active tab
  const getActiveContent = () => {
    const content = object[activeTab as keyof typeof object];
    return content ? formatContent(content) : '<p>No content available for this section.</p>';
  };

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <div className={styles.sidebar}>
        {headings.map((heading) => (
          <div
            key={heading}
            className={`${styles.sidebarItem} ${activeTab === heading ? styles.active : ""}`}
            onClick={() => handleTabClick(heading)}
          >
            {heading}
          </div>
        ))}
      </div>
 
      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.subContent}>
          <div
            className="document-content"
            dangerouslySetInnerHTML={{ __html: getActiveContent() }}
          />
        </div>
        <button className={styles.sendForApproval}>Send for approval</button>
      </div>
    </div>
  );
};
 
export default ScopeDocuments;