import { Box, Typography } from "@mui/material";
import React, { useState } from "react";

interface Document {
  id: number;
  title: string;
  type: "pdf" | "word" | "image";
  fileName: string;
}

const documents: Document[] = [
  {
    id: 1,
    title: "Document 1 - PDF",
    type: "pdf",
    fileName: "document1.pdf", // Stored in public folder
  },
  {
    id: 2,
    title: "Document 2 - Word",
    type: "word",
    fileName: "document2.docx", // Stored in public folder
  },
  {
    id: 3,
    title: "Document 3 - Image",
    type: "image",
    fileName: "document3.jpg", // Stored in public folder
  },
];

const Evidence: React.FC = () => {
  const [selectedDocument, setSelectedDocument] = useState<Document>(
    documents[0]
  );

  const handleDocumentChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const docId = parseInt(event.target.value, 10);
    const doc = documents.find((doc) => doc.id === docId);
    if (doc) {
      setSelectedDocument(doc);
    }
  };

  const renderDocumentContent = () => {
    const filePath = `/${selectedDocument.fileName}`;
  
    return (
      <Box
        sx={{
          width: "20%",
          height: "20%",
          borderRadius: "8px",
          overflow: "hidden",
          backgroundColor: "#fff",
          border: "1px solid #ddd",
          boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
        }}
      >
        <iframe
          src={filePath}
          title={selectedDocument.title}
          width="100%"
          height="100%"
          style={{
            border: "none",
            borderRadius: "0", // optional if your iframe has its own border
          }}
        />
      </Box>
    );
  };

  return (
    <div style={{ display: "flex" }}>
      <Box sx={{ minWidth: "200px", paddingY: "10px", overflowY: "auto" }}>
        <Typography>Documents</Typography>
        <form>
          {documents.map((doc) => (
            <div key={doc.id} style={{ margin: "10px 0" }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor:
                    selectedDocument.id === doc.id ? "#e0e0e0" : "transparent",
                  cursor: "pointer",
                }}
                onClick={() => setSelectedDocument(doc)}
              >
                <input
                  type="radio"
                  name="document"
                  value={doc.id}
                  checked={selectedDocument.id === doc.id}
                  onChange={handleDocumentChange}
                />
                <Typography sx={{ fontSize: "12px", marginTop: "2px" }}>
                  {doc.title}
                </Typography>
              </Box>
            </div>
          ))}
        </form>

        
      </Box>
      <div style={{ flexGrow: 1, padding: "10px" }}>
        {renderDocumentContent()}
      </div>
    </div>
  );
};

export default Evidence;
