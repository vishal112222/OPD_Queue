import { useEffect } from "react";
import styles from "./CDEDocuments.module.css";
import { useDecDocuments } from "../useDceDocuments";

const CDEDocuments = () => {
  const {
    fileInputRef,
    onFileChange,
    activeTab,
    setActiveTab, // <-- Make sure useDecDocuments exposes this
    handleTabClick,
    selectedImageUrl,
    uploadedDocs,
    zoomLevel,
    handleZoomIn,
    handleZoomOut,
    isLoadingDocument,
    setZoomLevel,
  } = useDecDocuments();

  const isPDF = (fileName: string) => fileName.toLowerCase().endsWith(".pdf");


  useEffect(() => {
    if (uploadedDocs.length > 0 && !activeTab) {
      const first = uploadedDocs[0];
      setActiveTab(first.s3Path); // unique id
      handleTabClick(first);
    }
  }, [uploadedDocs]);

  return (
    <div className={styles.container}>
      <div className={styles.sidebarStack}>
        <div className={styles.sidebar}>
          {uploadedDocs.map((data) => (
            <div
              key={data.s3Path}
              className={`${styles.sidebarItem} ${
                activeTab === data.fileName ? styles.active : ""
              }`}
              onClick={() => {
                handleTabClick(data);
                console.log("Clicked", activeTab === data.s3Path);
              }}
            >
              {data.fileName}
              {isLoadingDocument && activeTab === data.s3Path && (
                <span className={styles.spinner}>⟳</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Viewer */}
      <div className={styles.content}>
        <div className={styles.viewerContainer}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            style={{ display: "none" }}
          />

          {selectedImageUrl ? (
            isPDF(uploadedDocs.find((d) => d.s3Path === activeTab)?.fileName || "") ? (
              <iframe
                src={selectedImageUrl}
                className={styles.documentView}
                title="PDF"
              />
            ) : (
              <img
                src={selectedImageUrl}
                alt="doc"
                className={styles.documentView}
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: "center center",
                }}
              />
            )
          ) : (
            <div className={styles.emptyState}>
              <p>No document selected</p>
              <p className={styles.hint}>Click a document to preview</p>
            </div>
          )}

       <div className={styles.zoomControls}>
  
  {/* Zoom Percentage Dropdown */}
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

  {/* Buttons */}
  <div className={styles.zoomButtons}>
    <button onClick={handleZoomOut}>–</button>
    <button onClick={handleZoomIn}>+</button>
  </div>
</div>

        </div>
      </div>
    </div>
  );
};

export default CDEDocuments;
