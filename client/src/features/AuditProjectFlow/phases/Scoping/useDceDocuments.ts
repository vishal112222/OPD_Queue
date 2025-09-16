// useDecDocuments.tsx
"use client"

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { type RootState, useAppDispatch } from "../../../../redux/store";
import useAxios from "../../../../api/useAxios";
import {
  type cdeDocument,
  FileType,
  getSignedUrlAPI,
  getSignedUrlAPIForRead,
  fetchCdeDocs,
  updateDceDocument,
  generateDocument,
  deleteFile
} from "../../../../api/project";
import { setSelectedProject } from "../../../../redux/projectViewSlice";
import { showSnackbar } from "../../../../redux/phaseSlice";
import { type Project, setScope_document } from "../../../../redux/projectManagementSlice";

export const useDecDocuments = () => {
  const selectedProject = useSelector((state: RootState) => state.projectView.selectedProject);
  const loginUser = useSelector((state: RootState) => state.login.user)!;
  const [activeTab, setActiveTab] = useState<string>();
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const axiosInstance = useAxios();
  const dispatch = useAppDispatch();

  const uploadedDocs = useMemo(() => selectedProject?.cdeDocs || [], [selectedProject?.cdeDocs]);

  // Signed URL get+set logic
  // (Removed duplicate definition; see useCallback version below)

  // Sidebar/document click
  const handleTabClick = (doc: cdeDocument) => {
    setActiveTab(doc.fileName);
    fetchAndSetSignedUrl(doc.fileName);
  };

  // Upload logic: upload, update Redux, select uploaded file, put on top
  const handleUpload = async (file: File) => {
    try {
      const response = await getSignedUrlAPI(axiosInstance, file.name, file.type, selectedProject?._id || "");
      const signedUrl = response.data?.signedUrl;
      const uploadedUrl = response.data?.fileUrl;

      if (!signedUrl || !uploadedUrl) throw new Error("Missing signed URL or file URL from response.");

      const uploadResponse = await fetch(signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!uploadResponse.ok) throw new Error(`Failed to upload file to S3: ${uploadResponse.statusText}`);

      const dceData: cdeDocument = {
        fileName: file.name,
        fileType: FileType.DOCUMENT,
        folderName: "PI-dev-temp",
        s3Path: uploadedUrl,
        status: "uploaded",
        uploadedAt: new Date(),
        uploadedBy: loginUser.id,
      };

      // New file on top!
      const newCdeDocs = [dceData, ...uploadedDocs];
      const updatedProject: Project = { ...selectedProject!, cdeDocs: newCdeDocs };
      dispatch(setSelectedProject(updatedProject));
      dispatch(showSnackbar({ message: "Document uploaded successfully!", severity: "success" }));

      await updateDceDocument(axiosInstance, selectedProject!._id || "", dceData);

      // Select and preview new upload
      setActiveTab(file.name);
      await fetchAndSetSignedUrl(file.name);
    } catch (error) {
      console.error("Upload failed:", error);
    }
  };

  const removeFile = async (s3Path: string) => {
    try {
      const response = await deleteFile(axiosInstance, selectedProject?._id || "", s3Path);
      if (response) {
        dispatch(showSnackbar({ message: "Document Deleted successfully!", severity: "success" }));
      }
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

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

  const onFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await handleUpload(file);
      event.target.value = "";
    }
  };

  // Show first doc initially
// Ensure fetchAndSetSignedUrl is defined with useCallback (with correct deps)
const fetchAndSetSignedUrl = useCallback(
  async (
    fileName: string,
    setImage: (url: string) => void = setSelectedImageUrl
  ) => {
    try {
      const response = await getSignedUrlAPIForRead(axiosInstance, fileName, selectedProject?._id || "");
      const url = response.data;
      if (url) setImage(url);
    } catch (err) {
      console.error("Failed to get signed URL for viewing", err);
    }
  },
  [axiosInstance, selectedProject?._id]  // include all values used inside!
);

// then in useEffect:
useEffect(() => {
  if (uploadedDocs.length > 0 && !selectedImageUrl) {
    const firstDoc = uploadedDocs[0];
    setActiveTab(firstDoc.fileName);
    fetchAndSetSignedUrl(firstDoc.fileName);
  }
}, [uploadedDocs, selectedImageUrl, fetchAndSetSignedUrl]);
  // Persist and fetch docs on project change
  useEffect(() => {
    const loadDocs = async () => {
      if (!selectedProject?._id) return;
      try {
        const docs = await fetchCdeDocs(axiosInstance, selectedProject._id);
        // Sorted: new upload first
        const sorted = [...docs].sort((a, b) => new Date(String(b.uploadedAt)).getTime() - new Date(String(a.uploadedAt)).getTime());
        const updated: Project = { ...selectedProject, cdeDocs: sorted };
        dispatch(setSelectedProject(updated));
        if (sorted.length > 0) {
          setActiveTab(sorted[0].fileName);
          fetchAndSetSignedUrl(sorted[0].fileName);
        }
      } catch (err) {
        console.error("Failed to fetch CDE docs:", err);
      }
    };
    loadDocs();
  }, [selectedProject?._id, axiosInstance, dispatch, fetchAndSetSignedUrl, selectedProject]);

  // Zoom controls
  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.1, 3));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.1, 0.2));

  return {
    selectedProject,
    uploadedDocs,
    fileInputRef,
    onFileChange,
    activeTab,
    setActiveTab,
    fetchAndSetSignedUrl,
    selectedImageUrl,
    handleTabClick,
    removeFile,
    genrateReport,
    zoomLevel,
    handleZoomIn,
    handleZoomOut,
  };
};