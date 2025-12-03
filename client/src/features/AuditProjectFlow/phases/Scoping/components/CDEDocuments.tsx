
import styles from "./ScopeDocuments.module.css";
import styles1 from "../../DeviceIdentification/DeviceIdentificationView.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { useDecDocuments } from "../useDceDocuments";
import { useAppSelector } from "../../../../../redux/store";
import { selectSelectedPhase } from "../../../../../redux/phaseSlice";
import { Pencil } from "lucide-react";
import { useState } from "react";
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
    setZoomLevel,
    isLoadingDocument,
  } = useDecDocuments();

  const selectedPhase = useAppSelector(selectSelectedPhase);
  const isPDF = (fileName: string) => fileName.toLowerCase().endsWith(".pdf");
  const [editingFile, setEditingFile] = useState<string | null>("null");
  const [editedName, setEditedName] = useState("");

  return (
    <div className={styles.container}>
      {/* LEFT SIDEBAR (25%) */}
      <div className={styles.sidebarStack}>
        {/* Document List */}
      <div className={styles.sidebar}>
          {uploadedDocs
          .map((data, index) => (
         <div
  key={data.s3Path}
  className={`${styles.sidebarItem} ${
    activeTab === data.fileName ? styles.active : ""
  } ${isLoadingDocument ? styles.loading : ""}`} // Add loading class
  onClick={() => handleTabClick(data)}
              title= {data.fileName}
              
            >
              <div className={styles.docCotainer}>
                <div className={styles.docInfo}>
                  <span className={styles.documentNumber}>
                    {index+1}. 
              </span>
              
                 

                  {editingFile === data.fileName ? (
                    <input
                      value={editedName}
                      onChange={(e) => setEditedName(e.target.value)}
                      autoFocus
  style={{ 
                        width: "80%",
                        padding: "2px 4px",
                        fontSize: "14px",
                      }}
                    />
                  ) : (
                    <span>{data.fileName}</span>
                  )}
                </div>

                <div className={styles.Icon}>
                  <Pencil
                    className={styles.pencilIcon}
                    size={16}
                    onClick={(e) => {
                      e.stopPropagation(); // prevent triggering tab click
                      setEditingFile(data.fileName);
                      setEditedName(data.fileName);
                    }}
                    style={{ cursor: "pointer", marginLeft: "10px" }}
                  />
                </div>
              </div>

  {isLoadingDocument && activeTab === data.fileName && (
    <span className={styles.spinner}>⟳</span>
  )}
</div>
        ))}
      </div>

        {/* Sidebar Buttons should be inside sidebar area */}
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

      {/* RIGHT CONTENT (75%) */}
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
                style={{ transform: `scale(${zoomLevel})` }}
              />
            ) : (
              <img
                src={selectedImageUrl}
                alt="Uploaded Document"
                className={styles.documentView}
                style={{ transform: `scale(${zoomLevel})` }}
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
            <select
              className={styles.zoomDropdown}
              value={Math.round(zoomLevel * 100)}
              onChange={(e) => {
                const newZoom = Number(e.target.value) / 100;
                setZoomLevel(newZoom);
              }}
            >
              {Array.from({ length: 15 }, (_, i) => (i + 1) * 10).map((v) => (
                <option key={v} value={v}>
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
      </div>
      </div>
    </div>
  );
};

export default CDEDocuments;