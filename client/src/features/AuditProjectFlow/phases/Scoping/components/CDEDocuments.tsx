import styles from "./CDEDocuments.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { useDecDocuments } from "../useDceDocuments";
import { useAppSelector } from "../../../../../redux/store";
import { selectSelectedPhase } from "../../../../../redux/phaseSlice";
import { Plus, Trash2 } from "lucide-react";
import { useState } from "react";

const CDEDocuments = () => {
  const {
    fileInputRef,
    onFileChange,
    activeTab,
    handleTabClick,
    selectedImageUrl,
    uploadedDocs,
    zoomLevel,
    handleZoomIn,
    handleZoomOut,
    setZoomLevel,
    isLoadingDocument,
    imageLoadError,
    handleImageLoadError,
    handleDeleteDocument,
  } = useDecDocuments();
  
  const selectedPhase = useAppSelector(selectSelectedPhase);
  const [deleteConfirmation, setDeleteConfirmation] = useState<{
    show: boolean;
    s3Path: string;
    fileName: string;
  } | null>(null);

  const isPDF = (name: string) => name.toLowerCase().endsWith(".pdf");
  const hasDocuments = uploadedDocs.length > 0;

  const handleDeleteClick = (e: React.MouseEvent, s3Path: string, fileName: string) => {
    e.stopPropagation(); // Prevent tab click
    setDeleteConfirmation({ show: true, s3Path, fileName });
  };

  const confirmDelete = async () => {
    if (deleteConfirmation) {
      await handleDeleteDocument(deleteConfirmation.s3Path);
      setDeleteConfirmation(null);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirmation(null);
  };

  return (
    <div className={styles.container}>
      {/* Delete Confirmation Modal */}
      {deleteConfirmation?.show && (
        <div className={styles.modalOverlay}>
          <div className={styles.modalContent}>
            <h3 className={styles.modalTitle}>Delete Document</h3>
            <p className={styles.modalMessage}>
              Are you sure you want to delete <strong>{deleteConfirmation.fileName}</strong>?
              This action cannot be undone.
            </p>
            <div className={styles.modalButtons}>
              <button className={styles.cancelButton} onClick={cancelDelete}>
                Cancel
              </button>
              <button className={styles.deleteButton} onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Show sidebar only if documents exist */}
      {hasDocuments && (
        <div className={styles.sidebarStack}>
          {/* Document List */}
          <div className={styles.sidebar}>
            {uploadedDocs.map((data, index) => (
              <div
                key={data.s3Path}
                className={`${styles.sidebarItem} ${
                  activeTab === data.fileName ? styles.active : ""
                } ${isLoadingDocument ? styles.loading : ""}`}
                onClick={() => handleTabClick(data)}
                title={data.fileName}
              >
                <div className={styles.docCotainer}>
                  <div className={styles.docInfo}>
                    <span className={styles.documentNumber}>{index + 1}.</span>
                    <span className={styles.fileName}>{data.fileName}</span>
                  </div>
                  {selectedPhase === "scoping" && (
                    <button
                      className={styles.deleteIconButton}
                      onClick={(e) => handleDeleteClick(e, data.s3Path, data.fileName)}
                      aria-label="Delete document"
                      title="Delete document"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
                {isLoadingDocument && activeTab === data.fileName && (
                  <span className={styles.spinner}>⟳</span>
                )}
              </div>
            ))}
          </div>
          {/* Sidebar Buttons */}
          <div className={styles.sidebarButtons}>
            {selectedPhase === "scoping" && (
              <a onClick={() => fileInputRef.current?.click()} className={styles.uploadButton}>
                + Upload Document
              </a>
            )}
          </div>
        </div>
      )}

      {/* RIGHT CONTENT */}
      <div className={styles.content}>
        <div className={styles.viewerContainer}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            style={{ display: "none" }}
          />
          {selectedImageUrl && hasDocuments ? (
            <>
              {imageLoadError ? (
                <div className={styles.errorState}>
                  <p>❌ Error Loading Document</p>
                  <p className={styles.errorMessage}>
                    The image no longer exists or could not be loaded. The file may have been deleted or moved.
                  </p>
                </div>
              ) : isPDF(
                uploadedDocs.find((doc) => doc.fileName === activeTab)
                  ?.fileName || ""
              ) ? (
                <iframe
                  src={selectedImageUrl}
                  className={styles.documentView}
                  title="PDF Document"
                  style={{ transform: `scale(${zoomLevel})` }}
                />
              ) : (
                <img
                  src={selectedImageUrl}
                  alt="Uploaded Document"
                  className={styles.documentView}
                  style={{ transform: `scale(${zoomLevel})` }}
                  onError={handleImageLoadError}
                />
              )}
              {/* Zoom controls - only show when document is selected */}
              <div className={styles.zoomControls}>
                <select
                  className={styles.zoomDropdown}
                  value={Math.round(zoomLevel * 100)}
                  onChange={(e) => {
                    const newZoom = Number(e.target.value) / 100;
                    setZoomLevel(newZoom);
                  }}
                >
                  {Array.from({ length: 15 }, (_, i) => (i + 1) * 10).map((v) => (
                    <option key={v} value={v} className={styles.options}>
                      {v}%
                    </option>
                  ))}
                </select>
                <div className={styles.zoomButtons}>
                  <button onClick={handleZoomOut} aria-label="Zoom out">
                    –
                  </button>
                  <button onClick={handleZoomIn} aria-label="Zoom in">
                    +
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className={styles.emptyState}>
              {!hasDocuments ? (
                <>
                  <p>No documents uploaded</p>
                  <p className={styles.hint}>
                    Upload your first document to get started
                  </p>
                  {selectedPhase === "scoping" && (
                    <div className={styles.uploadButton}>
                      <PrimaryButton
                        startIcon={<Plus size={16} />}
                        children={"Upload Document"}
                        onClick={() => fileInputRef.current?.click()}
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  <p>No document selected</p>
                  <p className={styles.hint}>
                    Click on a document from the sidebar to preview it
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CDEDocuments;