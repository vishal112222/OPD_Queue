import type React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../../../redux/store";
import { setActiveTab } from "../../../../redux/scopeDocumentSlice";
import { useState, useEffect } from "react";
import { fetchProjectQuestionaire, updateScopeDocStatus } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import type { scopingQSTRNR } from "../../../../redux/projectManagementSlice";
import { DropResult } from "@hello-pangea/dnd";

const headingToIdMap: Record<string, string> = {
  Objective: "objective",
  "Business Overview": "businessOverview",
  "Cardholder Data Environment": "Cardholder Data Environment",
  "Connected Systems": "connectedSystems",
  "Third Parties": "Third Parties",
  "Out-of-Scope Systems": "outOfScope",
  "Data Flows": "dataFlow",
  "Risk Assessment": "riskAssessment",
};

export const useScopeDocument = () => {
  const axiosInstance = useAxios();
  const dispatch = useDispatch();
  const [headings, setHeadings] = useState<string[]>(
    Object.keys(headingToIdMap)
  );
  const activeTab = useSelector(
    (state: RootState) => state.scopeDocument.activeTab
  );
  const scopingdata = useSelector(
    (state: RootState) => state.projectView.selectedProject?.ScopeDocument
  );
  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [selectedScopingIndex, setSelectedScopingIndex] = useState(0);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(0);
  const [scopingDataArray, setScopingDataArray] = useState<scopingQSTRNR[]>([]);
  const [expandedAccordions, setExpandedAccordions] = useState<{
    [key: number]: boolean;
  }>({
    0: false, // Keep first accordion expanded by default
  });

  const currentScopingData = scopingDataArray[selectedScopingIndex] ?? {};
  const selectedQuestion =
    currentScopingData?.questions?.[selectedQuestionIndex];

    const [snackbarOpen, setSnackbarOpen] = useState(false);
const [snackbarMessage, setSnackbarMessage] = useState("");
const [snackbarSeverity, setSnackbarSeverity] = useState<
  "success" | "error" | "info" | "warning"
>("success");


  const handleAnswerChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setSelectedAnswer(event.target.value);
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
  }, [selectedProject]);

  const handleAccordionToggle = (index: number) => {
    setExpandedAccordions((prev) => {
      const isCurrentlyExpanded = prev[index];

      if (isCurrentlyExpanded) {
        // If clicking on an expanded accordion, just close it
        return {
          ...prev,
          [index]: false,
        };
      } else {
        // If opening a new accordion, close all others and open this one
        const newState: { [key: number]: boolean } = {};
        Object.keys(prev).forEach((key) => {
          newState[Number.parseInt(key)] = false;
        });
        newState[index] = true;
        return newState;
      }
    });
  };

  const handleQuestionSelect = (
    scopingIndex: number,
    questionIndex: number
  ) => {
    setSelectedScopingIndex(scopingIndex);
    setSelectedQuestionIndex(questionIndex);

    // Set the selected answer based on userResponse
    const question = scopingDataArray[scopingIndex]?.questions?.[questionIndex];
    if (question?.userResponse) {
      if (Array.isArray(question.userResponse)) {
        setSelectedAnswer(question.userResponse[0] || "");
      } else {
        setSelectedAnswer(question.userResponse);
      }
    } else {
      setSelectedAnswer(""); // Reset if no userResponse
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

  const handleTabClick = (heading: string) => {
    dispatch(setActiveTab(heading));
    const targetId = headingToIdMap[heading];
    if (targetId) {
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleHeadingDragEnd = (result: DropResult) => {
    if (!result.destination) return;

    const newOrder = Array.from(headings);
    const [moved] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, moved);

    setHeadings(newOrder);
  };
  const extractHtml = (data: unknown): string => {
    if (!data) return "";
    if (typeof data === "string") return data;

    if (
      typeof data === "object" &&
      "scope_document" in data &&
      typeof (data as Record<string, unknown>).scope_document === "string"
    ) {
      return (data as Record<string, unknown>).scope_document as string;
    }

    return "";
  };
  const getSectionContent = (html: string, tab?: string) => {
    if (!html || !tab) return "<p>No data available yet</p>";

    const parser = new DOMParser();
    const doc = parser.parseFromString(html, "text/html");

    const h2s = Array.from(doc.querySelectorAll("h2"));

    const normalize = (v: string) =>
      v
        .replace(/\u00A0/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const index = h2s.findIndex((h) =>
      normalize(h.textContent || "").includes(normalize(tab))
    );

    if (index === -1) {
      console.warn("Section not found:", tab);
      return "<p>No content available.</p>";
    }

    const start = h2s[index];
    const end = h2s[index + 1] ?? null;

    const container = document.createElement("div");
    let node = start.nextSibling;

    while (node && node !== end) {
      container.appendChild(node.cloneNode(true));
      node = node.nextSibling;
    }

    return container.innerHTML || "<p>No content available.</p>";
  };
  console.log("selectedProject?.scopeDocStatus", selectedProject);

  const [approvalStatus, setApprovalStatus] = useState<
    "approved" | "rejected" | "draft" | "pending" | null
  >(selectedProject?.scopeDocStatus || null);

  const axios = useAxios();

  const handleSend = async () => {
  if (!approvalStatus || !selectedProject?._id) {
   setSnackbarSeverity("warning");
    setSnackbarMessage("Please select Approve or Reject before sending.");
    setSnackbarOpen(true);
    return;
  }
  try {
    await updateScopeDocStatus(axios, selectedProject?._id, approvalStatus);
    setSnackbarSeverity("success");
    setSnackbarMessage(
      approvalStatus === "approved"
        ? "Scope document approved successfully."
        : "Scope document rejected successfully."
    );
    setSnackbarOpen(true);
  } catch (error) {
    console.error("Failed to update scope document status", error);
    setSnackbarSeverity("error");
    setSnackbarMessage("Failed to update scope document status.");
    setSnackbarOpen(true);
  }
};
        

  return {
    activeTab,
    handleTabClick,
    headings,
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
    scopingdata,
    handleHeadingDragEnd,
    extractHtml,
    getSectionContent,
    approvalStatus,
    setApprovalStatus,
    handleSend,
    snackbarOpen,
    setSnackbarOpen,
    snackbarMessage,
    snackbarSeverity,
  };
};
