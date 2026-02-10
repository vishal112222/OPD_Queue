import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { useSelector } from "react-redux";
import { RootState, useAppDispatch } from "../../../../redux/store";
import useAxios from "../../../../api/useAxios";
import {
  cdeDocument,
  FileType,
  getSignedUrlAPI,
  getSignedUrlAPIForRead,
  fetchCdeDocs,
  updateDceDocument,
  generateDocument,
  deleteFile,
  deleteCdeDoc, // Import the new API function
} from "../../../../api/project";
import { setSelectedProject } from "../../../../redux/projectViewSlice";
import { showSnackbar } from "../../../../redux/phaseSlice";
import {
  type Project,
  setScope_document,
} from "../../../../redux/projectManagementSlice";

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
  const [imageLoadError, setImageLoadError] = useState(false);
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

  const allowedTypes = [
    "application/pdf",
    "image/png",
    "image/jpeg",
    "text/plain",
  ];

  if (!allowedTypes.includes(file.type))
    return "Unsupported file type";

  if (file.type === "text/plain") {
    const text = await file.text();

    const scriptPattern =
      /<script|javascript:|onerror=|onload=/i;

    if (scriptPattern.test(text))
      return "Script content detected";
  }

  return null;
};


  const handleImageLoadError = useCallback(() => {
    setImageLoadError(true);
    dispatch(
      showSnackbar({
        message: "Error loading document. The file may no longer exist.",
        severity: "error",
      })
    );
  }, [dispatch]);

  // Fetch signed URL with proper error handling
  const fetchAndSetSignedUrl = useCallback(
    async (fileName: string) => {
      if (!selectedProjectId) return;

      setIsLoadingDocument(true);
      try {
        setSelectedImageUrl(null); // Clear old preview
        setImageLoadError(false); // Clear any previous error
        console.log("evidenceName3", fileName);
        const resp = await getSignedUrlAPIForRead(
          axiosInstance,
          fileName,
          selectedProjectId
        );

        if (resp.data) {
          // Check if response contains error message instead of URL
          const respData = resp.data;
          if (
            typeof respData === "string" &&
            (respData.includes("NoSuchKey") ||
              respData.includes("does not exist"))
          ) {
            setImageLoadError(true);
            dispatch(
              showSnackbar({
                message:
                  "Document no longer exists. The file may have been deleted or moved.",
                severity: "error",
              })
            );
          } else {
            setSelectedImageUrl(respData);
          }
        } else {
          console.warn(`No signed URL received for ${fileName}`);
        }
      } catch (err) {
        console.error("Failed to get signed URL for viewing", err);

        // Check if it's a NoSuchKey error (file doesn't exist in S3)
        const errorObj = err as {
          response?: { data?: { message?: string } };
          message?: string;
        };
        const errorMessage =
          errorObj?.response?.data?.message || errorObj?.message || "";
        const isNoSuchKeyError =
          errorMessage.includes("NoSuchKey") ||
          errorMessage.includes("does not exist");

        if (isNoSuchKeyError) {
          setImageLoadError(true);
          dispatch(
            showSnackbar({
              message:
                "Document no longer exists. The file may have been deleted or moved.",
              severity: "error",
            })
          );
        } else {
          dispatch(
            showSnackbar({
              message: "Failed to load document",
              severity: "error",
            })
          );
        }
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
            (a: cdeDocument, b: cdeDocument) =>
              new Date(b.uploadedAt).getTime() -
              new Date(a.uploadedAt).getTime()
          );

        dispatch(
          setSelectedProject({
            ...(selectedProject as Project),
            cdeDocs: sorted,
          })
        );

        // // Auto-select first document if available
        // if (sorted.length > 0) {
        //   const firstDoc = sorted[0];
        //   setActiveTab(firstDoc.fileName);
        //   await fetchAndSetSignedUrl(firstDoc.fileName);
        // }

        setDocsLoaded(true);
      } catch (err) {
        console.error("Failed to fetch CDE docs:", err);
        dispatch(
          showSnackbar({
            message: "Failed to load documents",
            severity: "error",
          })
        );
      }
    };

    loadDocs();
  }, []);

  // Handle tab clicks with proper async handling
  const handleTabClick = useCallback(
    async (doc: cdeDocument) => {
      // Prevent multiple clicks while loading
      if (isLoadingDocument) return;

      // Don't reload if already selected
      if (activeTab === doc.fileName) return;

      setActiveTab(doc.fileName);
      await fetchAndSetSignedUrl(doc.fileName);
    },
    [activeTab, isLoadingDocument]
  );

  // Delete document handler
  const handleDeleteDocument = useCallback(
    async (s3Path: string) => {
      if (!selectedProjectId) return;

      try {
        // Call the delete API
        await deleteCdeDoc(axiosInstance, selectedProjectId, s3Path);

        // Update Redux state by removing the deleted document
        const updatedDocs = uploadedDocs.filter((doc) => doc.s3Path !== s3Path);

        dispatch(
          setSelectedProject({
            ...(selectedProject as Project),
            cdeDocs: updatedDocs,
          })
        );

        // If the deleted document was active, select another one or clear
        const deletedDoc = uploadedDocs.find((doc) => doc.s3Path === s3Path);
        if (deletedDoc && activeTab === deletedDoc.fileName) {
          if (updatedDocs.length > 0) {
            // Select the first available document
            const firstDoc = updatedDocs[0];
            setActiveTab(firstDoc.fileName);
            await fetchAndSetSignedUrl(firstDoc.fileName);
          } else {
            // No documents left
            setActiveTab(undefined);
            setSelectedImageUrl(null);
          }
        }

        dispatch(
          showSnackbar({
            message: "Document deleted successfully!",
            severity: "success",
          })
        );
      } catch (err) {
        console.error("Failed to delete document:", err);
        dispatch(
          showSnackbar({
            message: "Failed to delete document",
            severity: "error",
          })
        );
      }
    },
    [
      axiosInstance,
      selectedProjectId,
      uploadedDocs,
      activeTab,
      dispatch,
      selectedProject,
      fetchAndSetSignedUrl,
    ]
  );

  const handleUpload = async (file: File) => {
    try {
      /** -----------------------
       *  1️⃣ Generate unique filename
       * ------------------------ */
      const getFileParts = (filename: string) => {
        const lastDot = filename.lastIndexOf(".");
        if (lastDot === -1) return { base: filename, ext: "" };
        return {
          base: filename.substring(0, lastDot),
          ext: filename.substring(lastDot),
        };
      };

      const generateUniqueName = (filename: string): string => {
        const { base, ext } = getFileParts(filename);

        const existingNames = new Set(uploadedDocs.map((d) => d.fileName));

        let finalName = filename;
        let counter = 1;

        while (existingNames.has(finalName)) {
          finalName = `${base} (${counter})${ext}`;
          counter++;
        }

        return finalName;
      };

      const uniqueName = generateUniqueName(file.name);

      /** -----------------------
       *  2️⃣ Get signed URL
       * ------------------------ */
      const { data } = await getSignedUrlAPI(
        axiosInstance,
        uniqueName,
        file.type,
        selectedProjectId || ""
      );

      const { signedUrl, fileUrl: s3Path } = data;

      if (!signedUrl || !s3Path)
        throw new Error("Missing signed URL or file URL from response.");

      /** -----------------------
       *  3️⃣ Upload to S3
       * ------------------------ */
      const uploadResp = await fetch(signedUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });

      if (!uploadResp.ok)
        throw new Error(`S3 upload failed: ${uploadResp.statusText}`);

      /** -----------------------
       *  4️⃣ Build document object
       * ------------------------ */
      const newDoc: cdeDocument = {
        fileName: uniqueName,
        fileType: FileType.DOCUMENT,
        folderName: "PI-dev-temp",
        s3Path,
        status: "uploaded",
        uploadedAt: new Date(),
        uploadedBy: loginUser.id,
      };

      /** -----------------------
       *  5️⃣ Prevent duplicates ✔
       * ------------------------ */
      const alreadyExists = uploadedDocs.some(
        (doc) =>
          doc.fileName === newDoc.fileName || doc.s3Path === newDoc.s3Path
      );

      let updatedDocs = uploadedDocs;

      if (!alreadyExists) {
        updatedDocs = [newDoc, ...uploadedDocs]; // add only once
      }

      /** -----------------------
       *  6️⃣ Update Redux (no backend overwrite)
       * ------------------------ */
      dispatch(
        setSelectedProject({
          ...(selectedProject as Project),
          cdeDocs: updatedDocs,
        })
      );

      dispatch(
        showSnackbar({
          message: "Document uploaded!",
          severity: "success",
        })
      );

      /** -----------------------
       *  7️⃣ Notify backend (but DO NOT re-fetch)
       * ------------------------ */
      await updateDceDocument(axiosInstance, selectedProjectId || "", newDoc);

      /** -----------------------
       *  8️⃣ Preview the uploaded doc
       * ------------------------ */
      setActiveTab(uniqueName);
      await fetchAndSetSignedUrl(uniqueName);
    } catch (error) {
      console.error("Upload failed:", error);
      dispatch(
        showSnackbar({
          message: "Upload failed",
          severity: "error",
        })
      );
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


  const removeFile = async (s3Path: string) => {
    try {
      await deleteFile(axiosInstance, selectedProjectId || "", s3Path);
      dispatch(
        showSnackbar({ message: "Document deleted!", severity: "success" })
      );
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

  const handleZoomIn = () => setZoomLevel((z) => Math.min(z + 0.1, 1));
  const handleZoomOut = () => setZoomLevel((z) => Math.max(z - 0.1, 0.1));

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
    setZoomLevel,
    isLoadingDocument,
    imageLoadError,
    handleImageLoadError,
    handleDeleteDocument, // Export the new delete handler
  };
};
