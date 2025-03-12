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
    const filePath = `/public/${selectedDocument.fileName}`;

    if (selectedDocument.type === "pdf") {
      return (
        <iframe
          src={filePath}
          width="100%"
          height="100%"
          title={selectedDocument.title}
        />
      );
    } else if (selectedDocument.type === "word") {
      return (
        <iframe
          // src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(
          //   filePath
          // )}`}
          src={`https://docs.google.com/document/d/${encodeURIComponent(
            filePath
          )}/preview`}
          width="100%"
          height="100%"
          title={selectedDocument.title}
        />
      );
    } else if (selectedDocument.type === "image") {
      return (
        <img
          src={filePath}
          alt={selectedDocument.title}
          width="100%"
          height="auto"
        />
      );
    }
    return null;
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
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
                onClick={() =>
                  handleDocumentChange({
                    target: { value: doc.id },
                  } as React.ChangeEvent<HTMLInputElement>)
                }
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
        <Typography sx={{ textAlign: "center", marginBottom: "1%" }}>
          {selectedDocument.title}
        </Typography>
        {renderDocumentContent()}
      </div>
    </div>
  );
};

export default Evidence;
