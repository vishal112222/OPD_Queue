"use client"

import type React from "react"
import { useSelector, useDispatch } from "react-redux"
import { useAppSelector, type RootState } from "../../../../../redux/store"
import { setActiveTab } from "../../../../../redux/scopeDocumentSlice"
import { useState, useEffect } from "react"
import { fetchProjectQuestionaire, fetchProjectQuestionairesort,generateDocument } from "../../../../../api/project"
import useAxios from "../../../../../api/useAxios"
import { scopingQSTRNR, setScope_document } from "../../../../../redux/projectManagementSlice"
import { selectSelectedPhase } from "../../../../../redux/phaseSlice"
import { DropResult} from "@hello-pangea/dnd";
import { Fullscreen } from "lucide-react"
import styles from "../components/ScopeDocuments.module.css"
     const headings = [
       "1. Objective",
       "2. Business Overview",
       "3. Cardholder Data Environment",
       "4. Connected Systems",
       "5. Third Parties",
       "6. Out-of-Scope Systems",
       "7. Data Flows",
       "8. Risk Assessment"
     ];

export const useScopeDocument = () => {
  const axiosInstance = useAxios()
  const dispatch = useDispatch()
  // const headings = Object.keys(headingToIdMap)
  const [isEditing, setIsEditing] = useState(false);
 const selectedPhase = useAppSelector(selectSelectedPhase);
  const activeTab = useSelector((state: RootState) => state.scopeDocument.activeTab)
  const scopingdata = useSelector((state: RootState) => state.projectView.selectedProject?.ScopeDocument)
  const [items, setItems] = useState(headings);
  const selectedProjectId = useSelector((state: RootState) => state.projectView.selectedProject?._id)

  const [editorContent, setEditorContent] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const uploadedDocs = useSelector((state: RootState) => state.projectView.selectedProject?.cdeDocs || [])
 
  const [selectedAnswer, setSelectedAnswer] = useState("")
  const [selectedScopingIndex, setSelectedScopingIndex] = useState(0)
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0)
  const [scopingDataArray, setScopingDataArray] = useState<scopingQSTRNR[]>([])
  const [expandedAccordions, setExpandedAccordions] = useState<{ [key: number]: boolean }>({
    0: false, // Keep first accordion expanded by default
  })

    const selectedProject = useSelector(  
        (state: RootState) => state.projectView.selectedProject
      );
      const scopeDocumentData = useSelector(
          (state: RootState) => state.projectManagement.ScopeDocument
        );

    const currentScopingData = scopingDataArray[selectedScopingIndex] ?? {};
    const selectedQuestion = currentScopingData?.questions?.[selectedQuestionIndex];

  const handleAnswerChange = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setSelectedAnswer(event.target.value)
  }


      const defaultSections: Record<string, string> = {
        '1. Objective': 'This is the objective section. Add your overall goal, purpose and scope of the assessment.',
        '2. Business Overview': 'This section describes how the organization functions, services, and core mission.',
        '3. Cardholder Data Environment': 'Details of systems, components, and processes that store, process, or transmit cardholder data.',
        '4. Connected Systems': 'Any internally connected systems that interact with the main environment.',
        '5. Third Parties': 'Vendors, cloud providers, and external services involved in processing.',
        'Out-of-Scope Systems': 'Systems intentionally excluded from scope with justification.',
        'Data Flows': 'Visual or written explanation of how data flows across environments.',
        'Risk Assessment': 'Summarized risks, likelihood, and mitigations.'
      };
        const [contentStore] = useState<Record<string, string>>(defaultSections);
  
  const formatContent = (content: string) => {
    if (!content) return '<p>No content available for this section.</p>';

    return content
      .replace(/### (.*?)(?=\n|$)/g, '<h3>$1</h3>')
      .replace(/## (.*?)(?=\n|$)/g, '<h2>$1</h2>')
      .replace(/# (.*?)(?=\n|$)/g, '<h1>$1</h1>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/- (.*?)(?=\n|$)/g, '<li>$1</li>')
      .replace(/(\n|^)(\s*<li>.*?<\/li>)(?=\n|$)/g, '<ul>$2</ul>')
      .replace(/\n\n/g, '</p><p>')
      .replace(/^\s*/, '<p>')
      .replace(/\s*$/, '</p>');
  };
  
    // const formatContent = (content: string) => {
    //   if (!content) return '<p>No content available for this section.</p>';
  
    //   return content
    //     .replace(/### (.*?)(?=\n|$)/g, '<h3>$1</h3>')
    //     .replace(/## (.*?)(?=\n|$)/g, '<h2>$1</h2>')
    //     .replace(/# (.*?)(?=\n|$)/g, '<h1>$1</h1>')
    //     .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    //     .replace(/- (.*?)(?=\n|$)/g, '<li>$1</li>')
    //     .replace(/(\n|^)(\s*<li>.*?<\/li>)(?=\n|$)/g, '<ul>$2</ul>')
    //     .replace(/\n\n/g, '</p><p>')
    //     .replace(/^\s*/, '<p>')
    //     .replace(/\s*$/, '</p>');
    // };
const getActiveContent = (tab: string) => {
  const uploadedSections = getSections();      // Record<string, string>
  const content = uploadedSections[tab] || defaultSections[tab] || "";
  return formatContent(content);
};



  // Load content when activeTab changes
  useEffect(() => {
    if (activeTab) {
      const html = getActiveContent(activeTab);
      setEditorContent(html);
    }
  }, [activeTab]);

  const applyFormat = (format: string, value: string | null = null) => {
    document.execCommand(format, false, value || undefined);
    const contentEl = document.querySelector('.editable-content');
    if (contentEl) {
      setEditorContent(contentEl.innerHTML);
    }
  };


  useEffect(() => {
    const fetchData = async () => {
      if (selectedProject?._id) {
        const data = await fetchProjectQuestionaire(axiosInstance, selectedProject._id)
        setScopingDataArray(data)
      }
    }

        fetchData();
      }, [axiosInstance, selectedProject]);

  const handleAccordionToggle = (index: number) => {
    setExpandedAccordions((prev) => {
      const isCurrentlyExpanded = prev[index]

      if (isCurrentlyExpanded) {
        // If clicking on an expanded accordion, just close it
        return {
          ...prev,
          [index]: false,
        }
      } else {
        // If opening a new accordion, close all others and open this one
        const newState: { [key: number]: boolean } = {}

        Object.keys(prev).forEach((key) => {
          newState[Number.parseInt(key)] = false
        })

        newState[index] = true

        return newState
      }
    })
  }
  const handleContentChange = (e: React.FormEvent<HTMLDivElement>) => {
  const container = e.currentTarget;
  const innerContent = container.querySelector(`.${styles.innerContent}`);
  if (innerContent) {
    setEditorContent(innerContent.innerHTML);
  }
};
const [isFullscreen, setIsFullscreen] = useState(false);

const toggleFullscreen = () => {
  setIsFullscreen(!isFullscreen);
  const mainContent = document.querySelector(`.${styles.mainContent}`);
  
  if (!isFullscreen) {
    mainContent?.requestFullscreen();
  } else {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
  }
};

// Listen for fullscreen changes (e.g., user pressing ESC)
useEffect(() => {
  const handleFullscreenChange = () => {
    setIsFullscreen(!!document.fullscreenElement);
  };
  
  document.addEventListener('fullscreenchange', handleFullscreenChange);
  return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
}, []);

  // const handleTabClick = (heading: string) => {
  //   setActiveTab(heading);
  //   setIsEditing(true);
  // };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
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
    alert('Generate Scope Document clicked');
  };

  const saveCurrentSubContent = () => {
    console.log("Saving content for:", activeTab);
    console.log("Content:", editorContent);
    alert(`Content saved for ${activeTab}!`);
  };
  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const updated = Array.from(items);
    const [moved] = updated.splice(result.source.index, 1);
    updated.splice(result.destination.index, 0, moved);

    setItems(updated);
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
        'Objective': 'Objective',
        'Business Overview': 'Business Overview',
        'Cardholder Data Environment': 'Cardholder Data Environment',
        'Connected Systems': 'Connected Systems',
        'Third-Party Services': 'Third Parties',
        'Out-of-Scope Systems': 'Out-of-Scope Systems',
        'Data Flows': 'Data Flows',
        'Risk Assessment Summary': 'Risk Assessment'
      };

      const mappedTitle = sectionMapping[title] || title;
      sections[mappedTitle] = sectionContent;
    }

    return sections;
  };

  const handleQuestionSelect = (scopingIndex: number, questionIndex: number) => {
    setSelectedScopingIndex(scopingIndex)
    setSelectedQuestionIndex(questionIndex)

    // Set the selected answer based on userResponse
    const question = scopingDataArray[scopingIndex]?.questions?.[questionIndex]
    if (question?.userResponse) {
      if (Array.isArray(question.userResponse)) {
        setSelectedAnswer(question.userResponse[0] || "")
      } else {
        setSelectedAnswer(question.userResponse)
      }
    } else {
            setSelectedAnswer(""); // Reset if no userResponse
    }
  };
  
  const refetchScopingData = async (sort?: string) => {
    if (selectedProject?._id) {
      const data = await fetchProjectQuestionairesort(
        axiosInstance,
        selectedProject._id,
        sort // pass sort to API
      );
      setScopingDataArray(data);
    }
  };
 
  useEffect(() => {
    if (selectedQuestion?.userResponse) {
      if (Array.isArray(selectedQuestion.userResponse)) {
        setSelectedAnswer(selectedQuestion.userResponse[0] || "")
      } else {
                setSelectedAnswer(selectedQuestion.userResponse);
      }
    } else {
            setSelectedAnswer("");
    }
    }, [selectedQuestion]);

const handleTabClick = (heading: string) => {
  dispatch(setActiveTab(heading));
  setIsEditing(true); // <--- NEW LINE: Enable editing mode when a tab is clicked

  // const targetId = headingToIdMap[heading];
  // if (targetId) {
  //   const targetElement = document.getElementById(targetId);
  //   if (targetElement) {
  //     targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
  //   }
  // }
};

  const getSections = (): Record<string, string> => {
  if (!scopeDocumentData || typeof scopeDocumentData !== "string") return {};
  return parseScopeDocument(scopeDocumentData);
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
    formatContent

    };
};
