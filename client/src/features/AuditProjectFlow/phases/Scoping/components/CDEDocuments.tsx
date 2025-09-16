// src/features/AuditProjectFlow/phases/Scoping/components/CDEDocuments.tsx

import styles from "./ScopeDocuments.module.css";
import styles1 from "../../DeviceIdentification/DeviceIdentificationView.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { useDecDocuments } from "../useDceDocuments";
import { useAppSelector } from "../../../../../redux/store";
import { selectSelectedPhase } from "../../../../../redux/phaseSlice";

const CDEDocuments = () => {
  const {
    fileInputRef,
    onFileChange,
    activeTab,
    handleTabClick,
    selectedImageUrl,
    uploadedDocs,
    genrateReport,
    zoomLevel,
    handleZoomIn,
    handleZoomOut,
    isLoadingDocument
  } = useDecDocuments();

  const selectedPhase = useAppSelector(selectSelectedPhase);
  const isPDF = (fileName: string) => fileName.toLowerCase().endsWith(".pdf");

  return (
    <div className={styles.container}>
      {/* Sidebar with unique s3Path keys */}
      <div className={styles.sidebar}>
        {uploadedDocs.map((data) => (
         <div
  key={data.s3Path}
  className={`${styles.sidebarItem} ${
    activeTab === data.fileName ? styles.active : ""
  } ${isLoadingDocument ? styles.loading : ""}`} // Add loading class
  onClick={() => handleTabClick(data)}
  title={data.fileName}
  style={{ 
    pointerEvents: isLoadingDocument ? 'none' : 'auto',
    opacity: isLoadingDocument ? 0.6 : 1 
  }}
>
  {data.fileName}
  {isLoadingDocument && activeTab === data.fileName && (
    <span className={styles.spinner}>⟳</span>
  )}
</div>
        ))}
      </div>

      {/* Document viewer */}
      <div className={styles.content}>
        <div className={styles.viewerContainer}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            style={{ display: "none" }}
          />

          {selectedImageUrl ? (
            isPDF(
              uploadedDocs.find((doc) => doc.fileName === activeTab)
                ?.fileName || ""
            ) ? (
              <iframe
                src={selectedImageUrl}
                className={styles.documentView}
                title="PDF Document"
              />
            ) : (
              <img
                src={selectedImageUrl}
                alt="Uploaded Document"
                className={styles.documentView}
              />
            )
          ) : (
            <div className={styles.emptyState}>
              <p>No document selected</p>
              <p className={styles.hint}>
                Click on a document from the sidebar to preview it
              </p>
            </div>
          )}

          <div className={styles.zoomControls}>
            <button onClick={handleZoomOut} aria-label="Zoom out">
              –
            </button>
            <span style={{ minWidth: 48, textAlign: "center" }}>
              {Math.round(zoomLevel * 100)}%
            </span>
            <button onClick={handleZoomIn} aria-label="Zoom in">
              +
            </button>
          </div>
        </div>
      </div>

      {/* Upload & generate report buttons */}
      <div className={styles.sidebarButtons}>
        {selectedPhase === "scoping" && (
          <button
            className={styles1.addDeviceButton}
            onClick={() => fileInputRef.current?.click()}
          >
            + Upload Document
          </button>
        )}
        {selectedPhase === "scoping" && uploadedDocs.length > 0 && (
          <PrimaryButton
            children={"Generate report"}
            onClick={genrateReport}
          />
        )}
      </div>
    </div>
  );
};

export default CDEDocuments;