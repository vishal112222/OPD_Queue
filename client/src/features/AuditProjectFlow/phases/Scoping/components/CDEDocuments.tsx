import styles from "./ScopeDocuments.module.css";
import { useDecDocuments } from "../useDceDocuments";
import styles1 from "../../DeviceIdentification/DeviceIdentificationView.module.css";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import useAxios from "../../../../../api/useAxios";
import {
  cdeDocument,
  fetchCdeDocs,
  generateDocument,
} from "../../../../../api/project";
import { useDispatch } from "react-redux";
import { setScope_document } from "../../../../../redux/projectManagementSlice";
import { useEffect, useState } from "react";
import { useAppSelector } from "../../../../../redux/store";
import { selectSelectedPhase } from "../../../../../redux/phaseSlice";

const CDEDocuments = () => {
  const axiosInstance = useAxios();
  const dispatch = useDispatch();
  const {
    fileInputRef,
    onFileChange,
    activeTab,
    handleTabClick,
    selectedImageUrl,
    selectedProject,
  } = useDecDocuments();
  const [uploadedDocs, setUploadedDocs] = useState<cdeDocument[]>(
    selectedProject?.cdeDocs || []
  );
  const [zoomLevel, setZoomLevel] = useState(1);
  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.1, 3));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.1, 0.2));
  const genrateReport = async () => {
    if (!selectedProject?._id) {
      console.error("No project selected. Cannot generate report.");
      return;
    }
    const payload = {
      projectId: selectedProject._id,
      fileNames: uploadedDocs.map((doc) => doc.fileName),
    };
    const report = await generateDocument(axiosInstance, payload);
    dispatch(setScope_document(report.scope_document));
  };

  useEffect(() => {
    const getDocs = async () => {
      if (selectedProject?._id) {
        try {
          const docs = await fetchCdeDocs(axiosInstance, selectedProject._id);
          setUploadedDocs(docs);
        } catch (error) {
          console.error("Failed to fetch CDE docs:", error);
        }
      }
    };
    getDocs();
  }, [selectedProject?._id, axiosInstance]);

  const isPDF = (fileName: string) => fileName.toLowerCase().endsWith(".pdf");
  const selectedPhase = useAppSelector(selectSelectedPhase);

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        {uploadedDocs.map((data, idx) => (
          <>
            <div
              key={idx}
              className={`${styles.sidebarItem} ${
                activeTab === data.status ? styles.active : ""
              }`}
              onClick={() => handleTabClick(data)}
            >
              {data.fileName}
            </div>
        
          </>
        ))}
        
      </div>

      <div style={{ marginTop: "30px", right: "250px", position: "relative" }}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            style={{ display: "none" }}
          />
          {selectedPhase === "scoping" && (
            <button
              className={styles1.addDeviceButton}
              onClick={() => fileInputRef.current?.click()}
            >
              + Upload Document
            </button>
          )}
        </div>

        {selectedPhase === "scoping" && uploadedDocs.length > 0 && (
          <div style={{marginTop: "410px", right: "400px", position: "relative"}}>
            <PrimaryButton
              children={"Generate report"}
              onClick={genrateReport}
            />
          </div>
        )}

      <div className={styles.content}>
  <div
    style={{
      position: "relative",
      width: "70vw",
      height: "65vh",
      margin: "auto",
      background: "#fafbfc",
      borderRadius: 16,
      boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      overflow: "hidden",
      border: "1px solid #e5e6ea",
    }}
  >
    {selectedImageUrl ? (
      isPDF(
        uploadedDocs.find((doc) => doc.fileName === activeTab)?.fileName || ""
      ) ? (
        <iframe
          src={selectedImageUrl}
          style={{
            border: "none",
            width: `${zoomLevel * 100}%`,
            height: `${zoomLevel * 100}%`,
            transition: "width 0.2s, height 0.2s",
            background: "#fff",
          }}
          title="PDF Document"
        />
      ) : (
        <img
          src={selectedImageUrl}
          alt="Uploaded Document"
          style={{
            maxWidth: "100%",
            maxHeight: "100%",
            width: `${zoomLevel * 100}%`,
            height: `${zoomLevel * 100}%`,
            objectFit: "contain",
            transition: "width 0.2s, height 0.2s",
            display: "block",
            margin: "auto",
            background: "#fff",
          }}
        />
      )
    ) : (
      <div className={styles.emptyState}>
        <p>No document selected</p>
        <p className={styles.hint}>Click on a document from the sidebar to preview it</p>
      </div>
    )}

    {/* Zoom controls */}
    <div
      style={{
        position: "absolute",
        bottom: 12,
        right: 18,
        display: "flex",
        flexDirection: "row",
        gap: 8,
        background: "#060101ff",
        borderRadius: 6,
        boxShadow: "0 1px 4px rgba(0,0,0,0.06)",
        padding: "6px 10px",
        zIndex: 10,
        alignItems: "center",
      }}
    >
      <button
        onClick={handleZoomOut}
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          border: "none",
          background: "#f0f0f0",
          fontSize: 20,
          cursor: "pointer",
        }}
        aria-label="Zoom out"
      >-</button>
      <span style={{ minWidth: 48, textAlign: "center", color: "white" }}>
        {Math.round(zoomLevel * 100)}%
      </span>
      <button
        onClick={handleZoomIn}
        style={{
          width: 30,
          height: 30,
          borderRadius: "50%",
          border: "none",
          background: "#f0f0f0",
          fontSize: 20,
          cursor: "pointer",
        }}
        aria-label="Zoom in"
      >+</button>
    </div>
  </div>
</div>
    </div>
  );
};

export default CDEDocuments;
