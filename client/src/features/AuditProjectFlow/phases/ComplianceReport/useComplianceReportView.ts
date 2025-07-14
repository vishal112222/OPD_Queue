import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../../../redux/store";
import {
  setSelectedReq,
  setSelectedSubReq,
  setSelectedControl,
  togglePageEdit,
  setVariables,
  resetChanges,
  setIsChanged,
  Requirement,
  Control,
  SubRequirement,
} from "../../../../redux/complianceReportSlice";
import axios from "axios";
import data from "./reqConfig";

export const useComplianceReportView = () => {
  const dispatch = useDispatch();
  const {
    selectedReq,
    selectedSubReq,
    selectedControl,
    pageEdit,
    variables,
    isChanged,
  } = useSelector((state: RootState) => state.complianceReport);

  useEffect(() => {
    // Ensure subReq and controls are always arrays
    const safeReq = {
      ...data[0],
      subReq: data[0].subReq.map((sub: SubRequirement) => ({
        ...sub,
        controls: sub.controls ?? [],
      })),
    };
    dispatch(setSelectedReq(safeReq));
  }, [dispatch]);

  const handleSubReqClick = (sub: SubRequirement) => {
    if (selectedSubReq?.id === sub.id) {
      dispatch(setSelectedSubReq(null));
      dispatch(setSelectedControl(null));
    } else {
      // Ensure controls is always an array
      dispatch(setSelectedSubReq({ ...sub, controls: sub.controls ?? [] }));
      dispatch(setSelectedControl(null));
    }
  };

  const handleControlClick = (control: { id: number; title: string }) => {
    dispatch(setSelectedControl(control));
  };

  const handleSave = async () => {
    try {
      console.log("Saving variables:", variables);
      
      if (selectedControl) {
        console.log("Saving for control:", selectedControl.title);
        await axios.put(
          `http://localhost:8000/api/roc-data/12345/${selectedControl.title}/save`,
          variables
        );
      } else if (selectedSubReq && !selectedSubReq.controls) {
        console.log("Saving for subReq:", selectedSubReq.title);
        
        const getControlValueForSubReq = (subReqTitle: string) => {
          switch (subReqTitle) {
            case 'Contact Information':
              return 'P_1';
            case 'Business Overview':
              return 'P_2'; 
            case 'Scope of work':
              return 'P_3'; 
            case 'Reviewed Environments':
              return 'P_4';
            case 'Quarterly Scans':
              return 'P_5';
            case 'Sampling and Evidences':
              return 'P_6';
            default:
              return 'P_1'; 
          }
        };
        
        const controlValue = getControlValueForSubReq(selectedSubReq.title);
        
        await axios.put(
          `http://localhost:8000/api/roc-data/12345/${controlValue}/save`,
          variables
        );
      }
      
      dispatch(resetChanges());
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      const axiosError = error as { response?: { data: unknown } };
      console.error("Error updating variables:", axiosError.response?.data || errorMessage);
    }
  };

  return {
    selectedReq,
    selectedSubReq,
    selectedControl,
    pageEdit,
    variables,
    isChanged,
    handleSubReqClick,
    handleSave,
    togglePageEdit: () => dispatch(togglePageEdit()),
    setSelectedReq: (req: Requirement) => dispatch(setSelectedReq(req)),
    setSelectedControl: (control: Control) => dispatch(setSelectedControl(control)),
    setVariables: (vars: Record<string, string | number | boolean>) => {
      dispatch(setVariables(vars));
      dispatch(setIsChanged(true));
    },
    data,
    handleControlClick,
  };
};

export const useDocumentViewer = (
  control: { title: string } | null,
  pageEdit: boolean,
  selectedSubReq?: { title: string } | null
) => {
  const [content, setContent] = useState<string>("");
  const dispatch = useDispatch();

  const fetchHtml = async () => {
    try {
      let apiEndpoint: string;
      
      if (control) {
        apiEndpoint = `http://localhost:8000/api/roc-data/12345/${control.title}/html`;
      } else if (selectedSubReq) {
        // New behavior for subReq without controls
        const getControlValueForSubReq = (subReqTitle: string) => {
          switch (subReqTitle) {
            case 'Contact Information':
              return 'P_1';
            case 'Business Overview':
              return 'P_2';
            case 'Scope of work':
              return 'P_3';
            default:
              return 'P_1';
          }
        };
        
        const controlValue = getControlValueForSubReq(selectedSubReq.title);
        apiEndpoint = `http://localhost:8000/api/roc-data/12345/${controlValue}/html`;
      } else {
        return; // No control or subReq selected
      }

      const response = await axios.post(apiEndpoint);
      const html = processHtml(response.data, pageEdit);
      setContent(html);
    } catch (error) {
      console.error("Error getting HTML:", error);
    }
  };

  useEffect(() => {
    if (control) {
      fetchHtml();
    } else if (selectedSubReq) {
      fetchHtml();
    }
  }, [pageEdit, control, selectedSubReq]);

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, "text/html");
    const initialVariables: Record<string, string> = {};

    doc.querySelectorAll("[data-variable]").forEach((el) => {
      initialVariables[el.getAttribute("data-variable") || ""] =
        el.tagName === "INPUT"
          ? (el as HTMLInputElement).value
          : el.textContent || "";
    });

    console.log("These are the initial variables: ", initialVariables);

    const updatedEvidences = Object.fromEntries(
      Object.entries(initialVariables).filter(([key]) => key.startsWith("R_"))
    );

    dispatch(setVariables(updatedEvidences));
  }, [content, dispatch]);

  const variables = useSelector((state: RootState) => state.complianceReport.variables);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement> | React.FormEvent<HTMLSpanElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLSpanElement;
    const variableName = target.getAttribute("data-variable") || "";
    const newValue: string | boolean =
      target instanceof HTMLInputElement && target.type === "checkbox"
        ? target.checked
        : target instanceof HTMLSpanElement
        ? target.textContent || ""
        : target.value;

    dispatch(
      setVariables({...variables, [variableName]: newValue })
    );
  };

  const processHtml = (htmlString: string, editable: boolean): string => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, "text/html");

    doc.querySelectorAll("[data-variable]").forEach((el) => {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        (el as HTMLInputElement).disabled = !editable;
      } else {
        el.setAttribute("contenteditable", editable ? "true" : "false");
      }
    });

    console.log("Processed HTML: ", doc.body.innerHTML);
    return doc.body.innerHTML;
  };

  useEffect(() => {
    setContent((prevContent) => processHtml(prevContent, pageEdit));
  }, [pageEdit]);

  return { content, handleInputChange };
};