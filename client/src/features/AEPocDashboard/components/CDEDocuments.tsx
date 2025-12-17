import React from "react";
import styles from "./CDEDocuments.module.css";
import { FileText, Upload } from "lucide-react";
import useDashboard from "../useDashboard";
 
// ---- Types ----
export interface CdeDoc {
  fileName: string;
  fileType: string;
  folderName: string;
  s3Path: string;
  status: "uploaded" | "pending"; 
  uploadedAt: string;
  uploadedBy: string;
}
 
interface DocumentCardProps {
  title: string;
  uploadedDate?: string;
  isUploaded: boolean;
  onUpload?: () => void;
}
 
// ---- UI Component ----
const DocumentCard: React.FC<DocumentCardProps> = ({
  title,
  uploadedDate,
  isUploaded,
  onUpload,
}) => {
  return (
    <div className={styles.cardContainer}>
      <div className={styles.card}>
        <div className={styles.cardHeader}>
          <div className={styles.iconContainer}>
            <FileText className={styles.icon} />
          </div>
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
    </div>
  );
};
 
// ---- Main Component ----
const CDEDocuments: React.FC = () => {
  const { project } = useDashboard();
 
  // Type-safe fallback (always an array)
  const cdeDocs: CdeDoc[] = Array.isArray(project?.cdeDocs)
    ? (project?.cdeDocs as CdeDoc[])
    : [];
 
  return (
    <div className={styles.wrapper}>
      <div className={styles.title}>CDE Documents</div>
 
      <div className={styles.grid}>
        {cdeDocs.length === 0 ? (
          <div className={styles.noDataContainer}>
            <p className={styles.noData}>No CDE documents Uploaded</p>
          </div>
        ) : (
          cdeDocs.map((doc: CdeDoc) => {
            const uploadedDate = new Date(doc.uploadedAt).toLocaleDateString();
 
            return (
              <DocumentCard
                key={doc.s3Path}
                title={doc.fileName}
                uploadedDate={uploadedDate}
                isUploaded={doc.status === "uploaded"}
              />
            );
          })
        )}
      </div>
    </div>
  );
};
 
export default CDEDocuments;