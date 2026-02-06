import { useSelector, useDispatch } from "react-redux";
import type React from "react";
import { useAppSelector, RootState } from "../../../../../redux/store";
import { setActiveTab } from "../../../../../redux/scopeDocumentSlice";
import { useState, useEffect } from "react";
import {
  fetchProjectQuestionaire,
  fetchProjectQuestionairesort,
  fetchScopeDoc,
  generateDocument,
  updateScopeDocStatus,
  updateProject,
} from "../../../../../api/project";
import useAxios from "../../../../../api/useAxios";
import {
  scopingQSTRNR,
  setScope_document,
} from "../../../../../redux/projectManagementSlice";
import { selectSelectedPhase } from "../../../../../redux/phaseSlice";
import { DropResult } from "@hello-pangea/dnd";
import { Fullscreen } from "lucide-react";
import styles from "../components/ScopeDocuments.module.css";
import type { NewProject } from "../../../../../redux/createNewProjectSlice";

const headings = [
  "1. Objective",
  "2. Business Overview",
  "3. Cardholder Data Environment",
  "4. Connected Systems",
  "5. Third Parties",
  "6. Out-of-Scope Systems",
  "7. Data Flows",
  "8. Risk Assessment",
];

export const useScopeDocument = () => {
  const axiosInstance = useAxios();
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const selectedPhase = useAppSelector(selectSelectedPhase);

  const activeTab = useSelector(
    (state: RootState) => state.scopeDocument.activeTab
  );

  const scopingdata = useSelector(
    (state: RootState) => state.projectView.selectedProject?.ScopeDocument
  );

  const [items, setItems] = useState(headings);

  const selectedProjectId = useSelector(
    (state: RootState) => state.projectView.selectedProject?._id
  );

  const [scopeExists, setScopeExists] = useState(true);

  const [editorContent, setEditorContent] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const uploadedDocs = useSelector(
    (state: RootState) => state.projectView.selectedProject?.cdeDocs || []
  );

  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [selectedScopingIndex, setSelectedScopingIndex] = useState(0);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const [scopingDataArray, setScopingDataArray] = useState<scopingQSTRNR[]>([]);
  const [expandedAccordions, setExpandedAccordions] = useState<{
    [key: number]: boolean;
  }>({
    0: true,
  });

  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const scopeDocumentData = useSelector(
    (state: RootState) => state.projectManagement.ScopeDocument
  );

  // Store edited content for each section
  const [sectionContent, setSectionContent] = useState<Record<string, string>>({});

  // Snackbar state
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<
    "success" | "error" | "warning" | "info"
  >("success");
  const [isLoadingReport, setIsLoadingReport] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const defaultSections: Record<string, string> = {
    "1. Objective":
      "<p>This is the objective section. Add your overall goal, purpose and scope of the assessment.</p>",
    "2. Business Overview":
      "<p>This section describes how the organization functions, services, and core mission.</p>",
    "3. Cardholder Data Environment":
      "<p>Details of systems, components, and processes that store, process, or transmit cardholder data.</p>",
    "4. Connected Systems":
      "<p>Any internally connected systems that interact with the main environment.</p>",
    "5. Third Parties":
      "<p>Vendors, cloud providers, and external services involved in processing.</p>",
    "6. Out-of-Scope Systems":
      "<p>Systems intentionally excluded from scope with justification.</p>",
    "7. Data Flows":
      "<p>Visual or written explanation of how data flows across environments.</p>",
    "8. Risk Assessment": "<p>Summarized risks, likelihood, and mitigations.</p>",
  };

  const [contentStore] = useState<Record<string, string>>(defaultSections);

  // NEW: Parse HTML content into sections based on h2 headings
  const parseHtmlScopeDocument = (htmlContent: string): Record<string, string> => {
    const sections: Record<string, string> = {};
    
    // Create a temporary div to parse HTML
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = htmlContent;
    
    // Get all h2 elements which represent section headings
    const h2Elements = tempDiv.querySelectorAll('h2');
    
    h2Elements.forEach((h2, index) => {
      const sectionTitle = h2.textContent?.trim() || '';
      
      // Map section titles to your heading names
      const sectionMapping: { [key: string]: string } = {
        'Objective': '1. Objective',
        'Business Overview': '2. Business Overview',
        'Cardholder Data Environment': '3. Cardholder Data Environment',
        'Connected Systems': '4. Connected Systems',
        'Third-Party Services': '5. Third Parties',
        'Third Parties': '5. Third Parties',
        'Out-of-Scope Systems': '6. Out-of-Scope Systems',
        'Data Flows': '7. Data Flows',
        'Risk Assessment Summary': '8. Risk Assessment',
        'Risk Assessment': '8. Risk Assessment',
      };
      
      const mappedTitle = sectionMapping[sectionTitle] || sectionTitle;
      
      // Get all content between this h2 and the next h2 (or end)
      const contentElements: Node[] = [];
      let currentElement = h2.nextSibling;
      const nextH2 = h2Elements[index + 1];
      
      while (currentElement && currentElement !== nextH2) {
        contentElements.push(currentElement);
        currentElement = currentElement.nextSibling;
      }
      
      // Create a temporary container to get the HTML content
      const contentDiv = document.createElement('div');
      contentElements.forEach(el => {
        if (el.nodeType === Node.ELEMENT_NODE || el.nodeType === Node.TEXT_NODE) {
          contentDiv.appendChild(el.cloneNode(true));
        }
      });
      
      sections[mappedTitle] = contentDiv.innerHTML.trim();
    });
    
    return sections;
  };

  const parseScopeDocument = (content: string) => {
    // Check if content is HTML (contains HTML tags)
    if (content.includes('<h2>') || content.includes('<p>')) {
      return parseHtmlScopeDocument(content);
    }
    
    // Otherwise, parse as markdown (legacy support)
    const sections: Record<string, string> = {};
    const parts = content.split(/^## /gm);
    
    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];
      const lines = part.split("\n");
      const title = lines[0].trim();
      const sectionContent = lines.slice(1).join("\n").trim();
      

      const sectionMapping: { [key: string]: string } = {
        Objective: "1. Objective",
        "Business Overview": "2. Business Overview",
        "Cardholder Data Environment": "3. Cardholder Data Environment",
        "Connected Systems": "4. Connected Systems",
        "Third-Party Services": "5. Third Parties",
        "Third Parties": "5. Third Parties",
        "Out-of-Scope Systems": "6. Out-of-Scope Systems",
        "Data Flows": "7. Data Flows",
        "Risk Assessment Summary": "8. Risk Assessment",
        "Risk Assessment": "8. Risk Assessment",
      };

      const mappedTitle = sectionMapping[title] || title;
      sections[mappedTitle] = sectionContent;
    }

    return sections;
  };

  const formatContent = (content: string) => {
    if (!content) return "<p>No content available for this section.</p>";
    
    // If content already contains HTML tags, return as-is (it's already formatted)
    if (content.includes('<p>') || content.includes('<h3>') || content.includes('<ul>')) {
      return content;
    }

    // Otherwise, convert markdown to HTML (legacy support)
    return content
      .replace(/### (.*?)(?=\n|$)/g, "<h3>$1</h3>")
      .replace(/## (.*?)(?=\n|$)/g, "<h2>$1</h2>")
      .replace(/# (.*?)(?=\n|$)/g, "<h1>$1</h1>")
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/- (.*?)(?=\n|$)/g, "<li>$1</li>")
      .replace(/(\n|^)(\s*<li>.*?<\/li>)(?=\n|$)/g, "<ul>$2</ul>")
      .replace(/\n\n/g, "</p><p>")
      .replace(/^\s*/, "<p>")
      .replace(/\s*$/, "</p>");
  };

  const getSections = (): Record<string, string> => {
    if (!scopeDocumentData || typeof scopeDocumentData !== "string") return {};
    return parseScopeDocument(scopeDocumentData);
  };

  const getActiveContent = (tab: string) => {
    // First check if we have edited content in sectionContent
    if (sectionContent[tab]) {
      return sectionContent[tab];
    }
    
    // Otherwise, get from uploaded sections or defaults
    const uploadedSections = getSections();
    const content = uploadedSections[tab] || defaultSections[tab] || "";
    return formatContent(content);
  };

  // Consolidated effect: when selected project changes, reset UI state,
  // load scope document (if any) and fetch scoping questions.
  useEffect(() => {
    let mounted = true;

    const runOnProjectChange = async () => {
      // Reset local editor/sections while loading
      setSectionContent({});
      setEditorContent("");

      // If no project selected, clear global and local state
      if (!selectedProject?._id) {
        dispatch(setScope_document({}));
        if (headings?.length) dispatch(setActiveTab(headings[0]));
        setScopingDataArray([]);
        return;
      }

      // Reset active tab to first heading for new project
      if (headings?.length) dispatch(setActiveTab(headings[0]));

      // 1) Load scope document for the selected project
      try {
        const resp = await fetchScopeDoc(axiosInstance, selectedProject._id);
        const raw = resp?.data?.scope_document;
        
        if (!raw) {
          dispatch(setScope_document({}));
          setScopeExists(false);
        } else if (typeof raw === "string") {
          const parsed = parseScopeDocument(raw);
          if (!mounted) return;
          setSectionContent(parsed);
          dispatch(setScope_document(raw as unknown as object));
          const content = getActiveContent(headings[0]);
          setEditorContent(content);
        } else if (typeof raw === "object" && raw !== null) {
          // try to extract string field first
          const obj = raw as Record<string, unknown>;
          const candidateFields = [
            "scope_document",
            "content",
            "document",
            "html",
            "text",
          ];
          let foundString: string | undefined;
          for (const f of candidateFields) {
            const v = obj[f];
            if (typeof v === "string") {
              foundString = v;
              break;
            }
          }
          if (foundString) {
            const parsed = parseScopeDocument(foundString);
            if (!mounted) return;
            setSectionContent(parsed);
            dispatch(setScope_document(foundString as unknown as object));
            const content = getActiveContent(headings[0]);
            setEditorContent(content);
          } else {
            // assume mapping of heading->text
            try {
              const mapping = obj as Record<string, string>;
              const validSections: Record<string, string> = {};
              for (const h of headings) {
                if (mapping[h] && typeof mapping[h] === "string")
                  validSections[h] = mapping[h];
              }
              if (Object.keys(validSections).length > 0) {
                if (!mounted) return;
                setSectionContent(validSections);
                dispatch(setScope_document(mapping as unknown as object));
                const content = getActiveContent(headings[0]);
                setEditorContent(content);
              } else {
                dispatch(setScope_document({}));
              }
            } catch {
              dispatch(setScope_document({}));
            }
          }
        } else {
          dispatch(setScope_document({}));
        }
      } catch {
        dispatch(setScope_document({}));
      }

      // 2) Fetch scoping questionnaire data
      try {
        const qstn = await fetchProjectQuestionaire(
          axiosInstance,
          selectedProject._id
        );
        if (!mounted) return;
        setScopingDataArray(qstn);
      } catch {
        // ignore fetch error for scoping data
      }
    };

    runOnProjectChange();

    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
console.log("scopingDataArray", scopingDataArray);
  const currentScopingData = scopingDataArray[selectedScopingIndex] ?? {};
  const selectedQuestion =
    currentScopingData?.questions?.[selectedQuestionIndex];

  const handleAnswerChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSelectedAnswer(event.target.value);
  };

  const fetchScopeDocument = async (projectId: string) => {
    try {
      const response = await fetchScopeDoc(axiosInstance, projectId);
      return response.data.scope_document;
    } catch {
      return null;
    }
  };

  const loadScopeDoc = async () => {
    setSectionContent({});
    setEditorContent("");

    if (!selectedProject?._id) return;

    const raw = await fetchScopeDocument(selectedProject._id);

    if (!raw) {
      dispatch(setScope_document({}));
      if (headings?.length) dispatch(setActiveTab(headings[0]));
      return;
    }

    // If it's a string → parse it
    if (typeof raw === "string") {
      const parsed = parseScopeDocument(raw);
      setSectionContent(parsed);

      dispatch(setScope_document(raw as unknown as object));

      const content = getActiveContent(headings[0]);
      setEditorContent(content);

      if (headings?.length) dispatch(setActiveTab(headings[0]));
      return;
    }

    // If not a string → fallback
    dispatch(setScope_document({}));
    if (headings?.length) dispatch(setActiveTab(headings[0]));
  };

  useEffect(() => {
    loadScopeDoc();
    // reload when selected project changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedProject?._id]);

  // Load sections from database when component mounts or data changes
  useEffect(() => {
    if (scopeDocumentData && typeof scopeDocumentData === "string") {
      const parsed = parseScopeDocument(scopeDocumentData);
      setSectionContent(parsed);
    }
  }, [scopeDocumentData]);

  // Load content when activeTab changes
  useEffect(() => {
    if (activeTab) {
      const content = getActiveContent(activeTab);
      setEditorContent(content);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab]);

  const applyFormat = (format: string, value: string | null = null) => {
    document.execCommand(format, false, value || undefined);
  };

  const handleAccordionToggle = (index: number) => {
    setExpandedAccordions((prev) => {
      const isCurrentlyExpanded = prev[index];

      if (isCurrentlyExpanded) {
        return {
          ...prev,
          [index]: false,
        };
      } else {
        const newState: { [key: number]: boolean } = {};

        Object.keys(prev).forEach((key) => {
          newState[Number.parseInt(key)] = false;
        });

        newState[index] = true;

        return newState;
      }
    });
  };

  const handleContentChange = (e: React.FormEvent<HTMLDivElement>) => {
    if (scopeStatus === "approved") return; // prevent edits if approved
    const newContent = e.currentTarget.innerHTML;
    
    if (activeTab) {
      setSectionContent(prev => ({
        ...prev,
        [activeTab]: newContent,
      }));
    }
  };

  const toggleFullscreen = () => {
    const mainContent = document.querySelector(`.${styles.mainContent}`);

    if (!isFullscreen) {
      mainContent?.requestFullscreen();
    } else {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      }
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const handleTabClick = (heading: string) => {
    dispatch(setActiveTab(heading));
    setIsEditing(true);
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDrop = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      const updated = Array.from(items);
      const [moved] = updated.splice(draggedIndex, 1);
      updated.splice(index, 0, moved);
      setItems(updated);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const generateReport = () => {
    alert("Generate Scope Document clicked");
  };

  const saveCurrentSubContent = async () => {
    if (!selectedProject?._id) {
      setSnackbarMessage("No project selected.");
      setSnackbarSeverity("error");
      setShowSnackbar(true);
      setTimeout(() => setShowSnackbar(false), 3000);
      return;
    }

    // ensure latest content for the active tab is included
    const mergedSections: Record<string, string> = {
      ...sectionContent,
      [activeTab]: sectionContent[activeTab] || editorContent || "",
    };

    // Build a single HTML document/string from the sections
    const buildFullHtml = () => {
      const parts: string[] = [];
      parts.push('<div class="scope-document">');
      parts.push('<h1>PCI DSS Scope Document Report</h1>');
      for (const h of headings) {
        const contentHtml = mergedSections[h] || defaultSections[h] || "";
        parts.push(`<h2>${h}</h2>`);
        parts.push(contentHtml);
      }
      parts.push('</div>');
      return parts.join("\n");
    };

    const fullHtml = buildFullHtml();

    // Preserve existing ScopeDocument metadata (id, project_name, etc.) if present
    const existingScopeObj = (selectedProject?.ScopeDocument as Record<string, unknown>) || {};
    const updatedScopeObj = {
      ...existingScopeObj,
      scope_document: fullHtml,
      // optionally update timestamp
      date: new Date().toISOString().slice(0, 10),
    };

    try {
      await updateProject(axiosInstance, selectedProject._id, {
        ScopeDocument: updatedScopeObj,
        __v: selectedProject?.__v ? selectedProject.__v + 1 : 1,
      } as Partial<NewProject>);

      // update local and global state
      setSectionContent(mergedSections);
      dispatch(setScope_document(updatedScopeObj));

      setSnackbarMessage("Scope document saved.");
      setSnackbarSeverity("success");
      setShowSnackbar(true);
    } catch (err) {
      console.error("Failed to save scope content:", err);
      setSnackbarMessage("Failed to save scope document. Please try again.");
      setSnackbarSeverity("error");
      setShowSnackbar(true);
    } finally {
      setTimeout(() => setShowSnackbar(false), 3000);
    }
  };

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const updated = Array.from(items);
    const [moved] = updated.splice(result.source.index, 1);
    updated.splice(result.destination.index, 0, moved);

    setItems(updated);
  };

  const handleQuestionSelect = (
    scopingIndex: number,
    questionIndex: number
  ) => {
    setSelectedScopingIndex(scopingIndex);
    setSelectedQuestionIndex(questionIndex);

    const question = scopingDataArray[scopingIndex]?.questions?.[questionIndex];
    if (question?.userResponse) {
      if (Array.isArray(question.userResponse)) {
        setSelectedAnswer(question.userResponse[0] || "");
      } else {
        setSelectedAnswer(question.userResponse);
      }
    } else {
      setSelectedAnswer("");
    }
  };

  const refetchScopingData = async (sort?: string) => {
    if (selectedProject?._id) {
      const data = await fetchProjectQuestionairesort(
        axiosInstance,
        selectedProject._id,
        sort
      );
      setScopingDataArray(data);
    }
  };

  useEffect(() => {
    if (selectedQuestion?.userResponse) {
      if (Array.isArray(selectedQuestion.userResponse)) {
        setSelectedAnswer(selectedQuestion.userResponse[0] || "");
      } else {
        setSelectedAnswer(selectedQuestion.userResponse);
      }
    } else {
      setSelectedAnswer("");
    }
  }, [selectedQuestion]);

  const genrateReport = async () => {
    if (!selectedProjectId) {
      setSnackbarMessage("No project selected.");
      setSnackbarSeverity("error");
      setShowSnackbar(true);
      return;
    }

    setIsLoadingReport(true);
    try {
      const payload = {
        projectId: selectedProjectId,
        fileNames: uploadedDocs.map((d) => d.fileName),
      };

      const report = await generateDocument(axiosInstance, payload);
      dispatch(setScope_document(report.scope_document));

      setSnackbarMessage("Scope document generated successfully!");
      setSnackbarSeverity("success");
      setShowSnackbar(true);
    } catch (error) {
      console.error("Failed to generate report:", error);
      setSnackbarMessage(
        "Failed to generate scope document. Please try again."
      );
      setSnackbarSeverity("error");
      setShowSnackbar(true);
    } finally {
      setIsLoadingReport(false);
    }
  };

  const updateStatus = async (status: "pending" | "approved" | "rejected" | "draft") => {
    if (!selectedProjectId) {
      setSnackbarMessage("No project selected.");
      setSnackbarSeverity("error");
      setShowSnackbar(true);
      return;
    }
    try {
      await updateScopeDocStatus(axiosInstance, selectedProjectId, status);
      setSnackbarMessage("Scope document sent successfully!");
      setSnackbarSeverity("success");
      setShowSnackbar(true);
    } catch (error) {
      console.error("Failed to update scope document status:", error);
      setSnackbarMessage(
        "Failed to update scope document status. Please try again."
      );
      setSnackbarSeverity("error");
      setShowSnackbar(true);
    }
  }

  const scopeStatus = selectedProject?.scopeDocStatus ?? "pending";

const statusLabelMap: Record<typeof scopeStatus, string> = {
  approved: "Approved",
  rejected: "Rejected",
  pending: "Pending",
  draft: "draft",
};

const statusClassMap: Record<typeof scopeStatus, string> = {
  approved: styles.approved,
  rejected: styles.rejected,
  pending: styles.pending,
  draft: styles.pending,
};


  return {
    activeTab,
    handleTabClick,
    headings,
    items,
    setItems,
    parseScopeDocument,
    isEditing,
    editorContent,
    setEditorContent,
    getActiveContent,
    applyFormat,
    draggedIndex,
    setDraggedIndex,
    dragOverIndex,
    setDragOverIndex,
    contentStore,
    setIsEditing,
    selectedPhase,
    selectedAnswer,
    selectedScopingIndex,
    selectedQuestionIndex,
    expandedAccordions,
    scopingDataArray,
    currentScopingData,
    selectedQuestion,
    handleAnswerChange,
    handleAccordionToggle,
    handleQuestionSelect,
    handleContentChange,
    genrateReport,
    toggleFullscreen,
    scopingdata,
    uploadedDocs,
    scopeDocumentData,
    refetchScopingData,
    handleDragEnd,
    getSections,
    handleDrop,
    defaultSections,
    handleDragStart,
    handleDragOver,
    generateReport,
    saveCurrentSubContent,
    Fullscreen,
    isFullscreen,
    formatContent,
    sectionContent,
    showSnackbar,
    snackbarMessage,
    snackbarSeverity,
    setShowSnackbar,
    isLoadingReport,
    updateStatus,
    statusLabelMap,
    statusClassMap,
    scopeStatus,
    scopeExists,
    setSnackbarMessage
  };
};