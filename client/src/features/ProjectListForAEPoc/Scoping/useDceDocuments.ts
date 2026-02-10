// src/features/AuditProjectFlow/phases/Scoping/hooks/useDecDocuments.tsx

"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { type RootState, useAppDispatch } from "../../../redux/store";
import useAxios from "../../../api/useAxios";
import {
  type cdeDocument,
  FileType,
  getSignedUrlAPI,
  getSignedUrlAPIForRead,
  fetchCdeDocs,
  updateDceDocument,
  generateDocument,
  deleteFile,
} from "../../../api/project";
import { setSelectedProject } from "../../../redux/projectViewSlice";
import { showSnackbar } from "../../../redux/phaseSlice";
import { type Project, setScope_document } from "../../../redux/projectManagementSlice";

export const useDecDocuments = () => {
  const dispatch = useAppDispatch();
  const axiosInstance = useAxios();
  
  const selectedProjectId = useSelector(
    (s: RootState) => s.projectView.selectedProject?._id
  );
  const selectedProject = useSelector(
    (s: RootState) => s.projectView.selectedProject
  );
  const loginUser = useSelector((s: RootState) => s.login.user)!;

  const [activeTab, setActiveTab] = useState<string>();
  const [selectedImageUrl, setSelectedImageUrl] = useState<string | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [docsLoaded, setDocsLoaded] = useState(false);
  const [isLoadingDocument, setIsLoadingDocument] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadedDocs: cdeDocument[] = useMemo(
    () => selectedProject?.cdeDocs || [],
    [selectedProject?.cdeDocs]
  );


const validateUploadFile = async (file: File): Promise<string | null> => {
  if (file.size === 0) return "File is empty";

  const MAX_SIZE = 10 * 1024 * 1024;
  if (file.size > MAX_SIZE) return "File exceeds 10MB";

  // MIME whitelist
  const allowedTypes = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "text/plain",
  ];

  if (!allowedTypes.includes(file.type))
    return "Unsupported file type";

  // script detection for text
  if (file.type === "text/plain") {
    const text = await file.text();

    const scriptPattern =
      /<script|javascript:|onerror=|onload=/i;

    if (scriptPattern.test(text))
      return "Script content detected";
  }

  return null;
};

  // Fetch signed URL with proper error handling
  const fetchAndSetSignedUrl = useCallback(
    async (fileName: string) => {
      if (!selectedProjectId) return;
      
      setIsLoadingDocument(true);
      try {
        setSelectedImageUrl(null); // Clear old preview
        console.log("evidenceName4", fileName);
        const resp = await getSignedUrlAPIForRead(
          axiosInstance,
          fileName,
          selectedProjectId
        );

        if (resp.data) {
          setSelectedImageUrl(resp.data);
        } else {
          console.warn(`No signed URL received for ${fileName}`);
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);
        dispatch(showSnackbar({ 
          message: "Failed to load document", 
          severity: "error" 
        }));
      } finally {
        setIsLoadingDocument(false);
      }
    },
    [axiosInstance, selectedProjectId, dispatch]
  );

  // Load docs initially - only once per project
  useEffect(() => {
    if (!selectedProjectId || docsLoaded) return;

    const loadDocs = async () => {
      try {
        const docs = await fetchCdeDocs(axiosInstance, selectedProjectId);
        const sorted = docs
          .slice()
          .sort(
            (a: cdeDocument, b:cdeDocument) =>
              new Date(b.uploadedAt).getTime() -
              new Date(a.uploadedAt).getTime()
          );

        dispatch(
          setSelectedProject({
            ...(selectedProject as Project),
            cdeDocs: sorted,
          })
        );

        // Auto-select first document if available
        if (sorted.length > 0) {
          const firstDoc = sorted[0];
          setActiveTab(firstDoc.fileName);
          await fetchAndSetSignedUrl(firstDoc.fileName);
        }

        setDocsLoaded(true);
      } catch (err) {
        console.error("Failed to fetch CDE docs:", err);
        dispatch(showSnackbar({ 
          message: "Failed to load documents", 
          severity: "error" 
        }));
      }
    };

    loadDocs();
  }, [selectedProjectId, axiosInstance, dispatch, selectedProject, fetchAndSetSignedUrl, docsLoaded]);

  // Handle tab clicks with proper async handling
  const handleTabClick = useCallback(async (doc: cdeDocument) => {
    // Prevent multiple clicks while loading
    if (isLoadingDocument) return;
    
    // Don't reload if already selected
    if (activeTab === doc.fileName) return;

    setActiveTab(doc.fileName);
    await fetchAndSetSignedUrl(doc.fileName);
  }, [activeTab, fetchAndSetSignedUrl, isLoadingDocument]);

  // Upload logic (unchanged but with better error handling)
  const handleUpload = async (file: File) => {
    try {
      const { data } = await getSignedUrlAPI(
        axiosInstance,
        file.name,
        file.type,
        selectedProjectId || ""
      );

      const { signedUrl, fileUrl: s3Path } = data;

      if (!signedUrl || !s3Path)
        throw new Error("Missing signed URL or file URL from response.");

      const uploadResp = await fetch(signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });

      if (!uploadResp.ok)
        throw new Error(`S3 upload failed: ${uploadResp.statusText}`);

      const newDoc: cdeDocument = {
        fileName: file.name,
        fileType: FileType.DOCUMENT,
        folderName: "PI-dev-temp",
         s3Path,
        status: "uploaded",
        uploadedAt: new Date(),
        uploadedBy: loginUser.id,
      };

      const updated = [newDoc, ...uploadedDocs];

      dispatch(
        setSelectedProject({
          ...(selectedProject as Project),
          cdeDocs: updated,
        })
      );

      dispatch(showSnackbar({ message: "Document uploaded!", severity: "success" }));

      await updateDceDocument(axiosInstance, selectedProjectId || "", newDoc);

      // Preview the uploaded document
      setActiveTab(file.name);
      await fetchAndSetSignedUrl(file.name);

    } catch (error) {
      console.error("Upload failed:", error);
      dispatch(showSnackbar({ 
        message: "Upload failed", 
        severity: "error" 
      }));
    }
  };

 const onFileChange = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {
  const file = e.target.files?.[0];
  if (!file) return;

  const error = await validateUploadFile(file);

  if (error) {
    dispatch(
      showSnackbar({
        message: error,
        severity: "error",
      })
    );

    e.target.value = "";
    return;
  }

  await handleUpload(file);
  e.target.value = "";
};

  // Rest of your functions remain the same...
  const removeFile = async (s3Path: string) => {
    try {
      await deleteFile(axiosInstance, selectedProjectId || "", s3Path);
      dispatch(showSnackbar({ message: "Document deleted!", severity: "success" }));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const genrateReport = async () => {
    if (!selectedProjectId) return console.error("No project selected.");

    const payload = {
      projectId: selectedProjectId,
      fileNames: uploadedDocs.map((d) => d.fileName),
    };

    const report = await generateDocument(axiosInstance, payload);
    dispatch(setScope_document(report.scope_document));
  };

  const MAX_ZOOM = 1.5;
const MIN_ZOOM = 0.1;

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.1, MAX_ZOOM));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.1, MIN_ZOOM));

  return {
    selectedProject,
    uploadedDocs,
    fileInputRef,
    onFileChange,
    activeTab,
    handleTabClick,
    selectedImageUrl,
    removeFile,
    genrateReport,
    zoomLevel,
    handleZoomIn,
    handleZoomOut,
    isLoadingDocument, // New state to show loading
    setActiveTab,
    setZoomLevel
  };
};