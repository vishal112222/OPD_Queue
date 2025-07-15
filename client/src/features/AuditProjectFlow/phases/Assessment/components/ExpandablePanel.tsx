import style from "./AssessmentComponents.module.css";
import { Box, Button, Typography } from "@mui/material";
import Evidence from "./Evidence";
import useExpandPanel from "../useExpandPanel";
import { useSelector } from "react-redux";
import { SelectedControlQuestions, selectedDeviceKey, selectedNewEvidences, selectedOldEvidences, selectSelectedControl } from "../../../../../redux/assessmentSlice";
import QuestionNavigator from "./QuestionNavigator";
import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import { gapEvidenceColumns } from "./EvidenceColumns";
import { useEffect, useState } from "react";
import GapDescriptionModal from "./gapModel";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { saveIdentifiedGaps } from "../../../../../api/rocData";
import useAxios from "../../../../../api/useAxios";
import { useGapEvidenceOptions } from "./useGapEvidenceOptions";

const ExpandablePanel = () => {
  const { selectedButton,isExpanded,handleButtonSelect } = useExpandPanel();
  const assessmentQuestions = useSelector(SelectedControlQuestions);
  const [gapRows, setGapRows] = useState<{ id: number; controlNumber: string; gapDescription: string;oldEvidence: string[]; evidence: string[];status: string }[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentRowId, setCurrentRowId] = useState<number | null>(null);
  const [gapText, setGapText] = useState("");
  const selectedControl = useSelector(selectSelectedControl);
  const oldEvidenceOptions = useSelector(selectedOldEvidences);
  const newEvidenceOptions = useSelector(selectedNewEvidences);
  const deviceRefKey = useSelector(selectedDeviceKey);
  const axios = useAxios();
  const handleAddDescription = (rowId: number) => {
    
    const selectedRow = gapRows.find(row => row.id === rowId);
    setGapText(selectedRow?.gapDescription || "");
    setCurrentRowId(rowId);
    setModalOpen(true);
  };
  const {fetchEvidenceOptions} = useGapEvidenceOptions();

  useEffect(() => {
    setGapRows([]);
  },[selectedControl])
  
  const handleModalSave = () => {
    setGapRows(prev =>
      prev.map(row =>
        row.id === currentRowId ? { ...row, gapDescription: gapText } : row
      )
    );
    setModalOpen(false);
    setCurrentRowId(null);
    setGapText("");
  };

  const handleAddGap = () => {
    if(deviceRefKey!="")
    {
      const newGap = {
        id: Date.now(),
        controlNumber: selectedControl?.title || "",
        gapDescription: "",
        oldEvidence: [],
        evidence: [],
        status: "Yet to send",
      };
      setGapRows((prev) => [...prev, newGap]);
    }
    
  };

  const handleDeleteGap = (id: number) => {
    setGapRows((prev) => prev.filter((gap) => gap.id !== id));
  };

  const handleOnChange = (
    event: React.ChangeEvent<{ value: unknown }>,
    rowId: number,
    field: "evidence" | "oldEvidence"
  ) => {
    const newValue = event.target.value as string[];
  
    setGapRows((prev) =>
      prev.map((row) =>
        row.id === rowId ? { ...row, [field]: newValue } : row
      )
    );
  };

  const handleOnChangeStatus = (
    event: React.ChangeEvent<{ value: unknown }>,
    rowId: number
  ) => {
    const newValue = event.target.value as string;
  
    setGapRows((prev) =>
      prev.map((row) =>
        row.id === rowId
          ? {
              ...row,
              status: newValue,
            }
          : row
      )
    );
  };

  const {
    statusOptions,
  } = useGapEvidenceOptions();

  const handleSave = async () => {
    const hasInvalidRows = gapRows.some(
      (row) =>
        !row.gapDescription?.trim() || !Array.isArray(row.evidence) || row.evidence.length === 0
    );
  
    if (hasInvalidRows) {
      alert("Please fill in gap description and select at least one evidence for all entries.");
      return;
    }
  
    const data = {
      identifiedGaps: gapRows.map((row) => ({
        gapDesc: row.gapDescription,
        status: row.status,
        oldEvidence: row.oldEvidence,
        evidences: row.evidence,
      })),
    };
  
    try {
      await saveIdentifiedGaps(axios, deviceRefKey.split("_")[1], selectedControl?.title || "", data);
      alert("Gaps saved successfully.");
    } catch (err) {
      console.error("Failed to save identified gaps", err);
      alert("Error while saving gaps.");
    }
  };

  
  
  
  const renderContent = () => {
    switch (selectedButton) {
      case "Evidence":
        return (
          <Box>
            <Evidence />
          </Box>
        );
      
      case "All assessment Questions":
        return (
          <Box>
          {assessmentQuestions?.length > 0 ? (
            <QuestionNavigator assessmentQuestions={assessmentQuestions}/>
          ) : (
            <Typography variant="body2" sx={{ mt: 2 }}>
              No questions available.
            </Typography>
          )}
        </Box>
        );
        case "Identified gaps":
          
        return (
          <Box>
            <GapDescriptionModal
            open={modalOpen}
            description={gapText}
            onChange={setGapText}
            onClose={() => setModalOpen(false)}
            onSave={handleModalSave}
          />
            <EnhancedTable
              columns={gapEvidenceColumns(
                handleDeleteGap,
                handleAddDescription,
                handleOnChange,
                handleOnChangeStatus,
                newEvidenceOptions,
                oldEvidenceOptions,
                statusOptions
              )}
              data={gapRows}
              onRowClick={(row) => console.log("Row clicked:", row)}
              idField="id"
            />


            <Box
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              marginTop={2}
            >
              <button
                className={style.addDeviceButton}
                onClick={handleAddGap}
              >
                + Add gap
              </button>
              
              <PrimaryButton onClick={handleSave}>
                Save
              </PrimaryButton>
            </Box>

          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <div className={isExpanded ? style.expandablePanel : style.collapsedPanel}
    >
      <div className={style.panelHeader}>
        <Button
          variant="outlined"
          className={`${style.button} ${
            selectedButton === "Evidence" ? style.active : ""
          }`}
          onClick={() => handleButtonSelect("Evidence")}
        >
          Evidence
        </Button>
        <Button
          className={`${style.button} ${
            selectedButton === "Identified gaps" ? style.active : ""
          }`}
          onClick={async () => {
            handleButtonSelect("Identified gaps");
            await fetchEvidenceOptions();
          }}
        >
          Identified gaps
        </Button>
       
        <Button
          className={`${style.button} ${
            selectedButton === "All assessment Questions" ? style.active : ""
          }`}
          onClick={() => handleButtonSelect("All assessment Questions")}
        >
          All assessment Questions
        </Button>
      </div>
      <div className={style.panelContent}>{renderContent()}</div>
    </div>
  );
};

export default ExpandablePanel;
