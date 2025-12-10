import React from "react";
import styles from "./CDEDocuments.module.css";
import { FileText, Upload } from "lucide-react";

interface DocumentCardProps {
  title: string;
  uploadedDate?: string;
  isUploaded: boolean;
  onUpload?: () => void;
}

const DocumentCard: React.FC<DocumentCardProps> = ({
  title,
  uploadedDate,
  isUploaded,
  onUpload,
}) => {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <FileText className={styles.icon} />
        <div>
          <p className={styles.cardTitle}>{title}</p>
          <p className={styles.cardSub}>
            {isUploaded ? `Uploaded: ${uploadedDate}` : "Not uploaded"}
          </p>
        </div>
      </div>

      {isUploaded ? (
        <p className={styles.successText}>✔ Document uploaded</p>
      ) : (
        <button className={styles.uploadBtn} onClick={onUpload}>
          <Upload size={16} /> &nbsp; Upload Document
        </button>
      )}
    </div>
  );
};

const CDEDocuments = () => {
  return (
    <div className={styles.wrapper}>
      <h2 className={styles.title}>CDE Documents</h2>

      <div className={styles.grid}>
        <DocumentCard
          title="Asset Inventory"
          uploadedDate="15/11/2025"
          isUploaded={true}
        />

        <DocumentCard
          title="Data Flow Diagram"
          isUploaded={false}
          onUpload={() => alert("Upload clicked")}
        />

        <DocumentCard
          title="Network Diagram"
          uploadedDate="18/11/2025"
          isUploaded={true}
        />
      </div>
    </div>
  );
};

export default CDEDocuments;
