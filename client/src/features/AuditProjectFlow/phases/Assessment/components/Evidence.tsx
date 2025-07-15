import { Box, Typography } from "@mui/material";
import React from "react";
import { useEvidenceUpload } from "./useEvidenceUpload";
import styles1 from "../../DeviceIdentification/DeviceIdentificationView.module.css";

export type EvidenceType = {
  name: string;
  type: string;
  url: string;
  questionId: string;
};

const Evidence: React.FC = () => {
  const {
    selectedDocument,
    documents,
    onFileChange,
    fileInputRef,
    fetchAndSetSignedUrlForDoc,
  } = useEvidenceUpload();

  return (
    <div style={{ display: "flex" }}>
      <Box sx={{ width: "70%", padding: "16px" }}>
        {documents.map((doc, index) => {
          const isSelected = selectedDocument?.name === doc.name;
          const displayName = doc.name.replace(/\.[^/.]+$/, "");
  
          return (
            <Box
              key={index}
              onClick={() => fetchAndSetSignedUrlForDoc(doc)}
              sx={{
                cursor: "pointer",
                marginBottom: "12px",
                color: isSelected ? "#d32f2f" : "#333",
                fontWeight: isSelected ? "bold" : "normal",
                fontSize: "16px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <Typography sx={{ mr: 1 }}>{index + 1}.</Typography>
              <Typography sx={{ color: isSelected ? "#d32f2f" : "#333" }}>
                {displayName}{" "}
                <Typography
                  component="span"
                  sx={{
                    fontSize: "14px",
                    color: "#888",
                    marginLeft: "4px",
                    fontWeight: "normal",
                  }}
                >
                  ({doc.type})
                </Typography>
              </Typography>
            </Box>
          );
        })}
  
        <Box mt={2}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={onFileChange}
            style={{ display: "none" }}
          />
          <button
            className={styles1.addDeviceButton}
            onClick={(e) => {
              e.preventDefault();
              fileInputRef.current?.click();
            }}
          >
            + Upload Document
          </button>
        </Box>
      </Box>
  
      {/* Right section for preview */}
      <Box
        sx={{
          flexGrow: 1,
          padding: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          borderLeft: "1px solid #eee",
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            border: "1px solid #ccc",
            borderRadius: "8px",
            overflow: "hidden",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            backgroundColor: "#fff",
          }}
        >
          {selectedDocument ? (
            selectedDocument.type === "application/pdf" ? (
              <iframe
                src={selectedDocument.url}
                width="100%"
                height="100%"
                style={{ border: "none" }}
                title="PDF Document"
              />
            ) : (
              <img
                src={selectedDocument.url}
                alt="Uploaded"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            )
          ) : (
            <Box
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#999",
              }}
            >
              No document selected
            </Box>
          )}
        </Box>
      </Box>
    </div>
  );
  
};

export default Evidence;
