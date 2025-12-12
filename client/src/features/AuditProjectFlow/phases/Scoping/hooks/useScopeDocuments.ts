import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { useAppSelector, RootState } from "../../../../../redux/store";
import { setActiveTab } from "../../../../../redux/scopeDocumentSlice";
import { useState, useEffect } from "react";
import {
  fetchProjectQuestionaire,
  fetchProjectQuestionairesort,
  generateDocument,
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

  const currentScopingData = scopingDataArray[selectedScopingIndex] ?? {};
  const selectedQuestion =
    currentScopingData?.questions?.[selectedQuestionIndex];

  const handleAnswerChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSelectedAnswer(event.target.value);
  };

  const defaultSections: Record<string, string> = {
    "1. Objective":
      "This is the objective section. Add your overall goal, purpose and scope of the assessment.",
    "2. Business Overview":
      "This section describes how the organization functions, services, and core mission.",
    "3. Cardholder Data Environment":
      "Details of systems, components, and processes that store, process, or transmit cardholder data.",
    "4. Connected Systems":
      "Any internally connected systems that interact with the main environment.",
    "5. Third Parties":
      "Vendors, cloud providers, and external services involved in processing.",
    "6. Out-of-Scope Systems":
      "Systems intentionally excluded from scope with justification.",
    "7. Data Flows":
      "Visual or written explanation of how data flows across environments.",
    "8. Risk Assessment": "Summarized risks, likelihood, and mitigations.",
  };
  
  const [contentStore] = useState<Record<string, string>>(defaultSections);

  // Store edited content for each section
  const [sectionContent, setSectionContent] = useState<Record<string, string>>({});
  
  // Snackbar state
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error" | "warning" | "info">("success");
  const [isLoadingReport, setIsLoadingReport] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const formatContent = (content: string) => {
    if (!content) return "<p>No content available for this section.</p>";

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

  const parseScopeDocument = (content: string) => {
    const sections: Record<string, string> = {};

    const parts = content.split(/^## /gm);
    for (let i = 1; i < parts.length; i++) {
      const part = parts[i];
      const lines = part.split("\n");
      const title = lines[0].trim();
      const sectionContent = lines.slice(1).join("\n").trim();

      // Map section titles to your heading names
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

  const getSections = (): Record<string, string> => {
    if (!scopeDocumentData || typeof scopeDocumentData !== "string") return {};
    return parseScopeDocument(scopeDocumentData);
  };

  const getActiveContent = (tab: string) => {
    const uploadedSections = getSections();
    const content = uploadedSections[tab] || defaultSections[tab] || "";
    return formatContent(content);
  };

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
      const html = getActiveContent(activeTab);
      setEditorContent(html);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTab, sectionContent]);

  const applyFormat = (format: string, value: string | null = null) => {
    document.execCommand(format, false, value || undefined);
  };

  useEffect(() => {
    const fetchData = async () => {
      if (selectedProject?._id) {
        const data = await fetchProjectQuestionaire(
          axiosInstance,
          selectedProject._id
        );
        setScopingDataArray(data);
      }
    };

    fetchData();
  }, [axiosInstance, selectedProject]);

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
    const newContent = e.currentTarget.innerHTML;
    
    // Only update section content, don't update editorContent during typing
    if (activeTab) {
      setSectionContent(prev => ({
        ...prev,
        [activeTab]: newContent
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

  const saveCurrentSubContent = () => {
    console.log("Saving content for:", activeTab);
    console.log("Content:", editorContent);
    
    // Show snackbar instead of alert
    setSnackbarMessage(`Content saved for ${activeTab}!`);
    setShowSnackbar(true);
    
    // Hide snackbar after 3 seconds
    setTimeout(() => {
      setShowSnackbar(false);
    }, 3000);

    // Here you would typically make an API call to save the content
    // await saveDocument(axiosInstance, { section: activeTab, content: editorContent });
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
      setSnackbarMessage("Failed to generate scope document. Please try again.");
      setSnackbarSeverity("error");
      setShowSnackbar(true);
    } finally {
      setIsLoadingReport(false);
    }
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
    isLoadingReport
  };
};