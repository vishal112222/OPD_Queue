import React from "react";
import { useDocumentViewer } from "./useComplianceReportView";
import styles from "./complianceReportView.module.css";

interface DocumentViewerProps {
  control: { title: string } | null;
  pageEdit: boolean;
  selectedSubReq?: { title: string } | null;
}

const DocumentViewer: React.FC<DocumentViewerProps> = ({ control, pageEdit, selectedSubReq }) => {
  const { content, handleInputChange } = useDocumentViewer(control, pageEdit, selectedSubReq);

  return (
    <div
      contentEditable = {false}
      dangerouslySetInnerHTML={{ __html: content }}
      onChange={handleInputChange}
      onInput={handleInputChange}
      className={styles.documentContainer}
    />
  );
};

export default DocumentViewer;