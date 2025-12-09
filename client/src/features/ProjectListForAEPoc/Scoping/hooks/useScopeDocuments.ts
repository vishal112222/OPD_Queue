"use client";

import type React from "react";

import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../../../redux/store";
import { setActiveTab } from "../../../../redux/scopeDocumentSlice";
import { useState, useEffect } from "react";
import { fetchProjectQuestionaire } from "../../../../api/project";
import useAxios from "../../../../api/useAxios";
import type { scopingQSTRNR } from "../../../../redux/projectManagementSlice";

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
    0: false, 
  });

  const search = useSelector((state: RootState) => state.qstnrFilters.search);

  const currentScopingData = scopingDataArray[selectedScopingIndex] ?? {};
  const selectedQuestion =
    currentScopingData?.questions?.[selectedQuestionIndex];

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
          selectedProject._id,
          search
        );
        setScopingDataArray(data);
      }
    };

    fetchData();
  }, [selectedProject, axiosInstance, search]);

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

  const handleHeadingDragEnd = (result: any) => {
    if (!result.destination) return;

    const newOrder = Array.from(headings);
    const [moved] = newOrder.splice(result.source.index, 1);
    newOrder.splice(result.destination.index, 0, moved);

    setHeadings(newOrder);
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
  };
};
