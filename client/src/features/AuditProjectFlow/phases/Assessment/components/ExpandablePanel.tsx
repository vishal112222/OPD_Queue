import style from "./AssessmentComponents.module.css";
import { Box, Button, Typography } from "@mui/material";
import Evidence from "./Evidence";
import useExpandPanel from "../useExpandPanel";
import { useSelector } from "react-redux";
import { SelectedControlQuestions, selectedDeviceKey, selectSelectedControl } from "../../../../../redux/assessmentSlice";
import QuestionNavigator from "./QuestionNavigator";
import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import { gapEvidenceColumns } from "./EvidenceColumns";
import { useState } from "react";
import GapDescriptionModal from "./gapModel";

const ExpandablePanel = () => {
  const { selectedButton,isExpanded,handleButtonSelect } = useExpandPanel();
  const assessmentQuestions = useSelector(SelectedControlQuestions);
  const [gapRows, setGapRows] = useState<{ id: number; controlNumber: string; gapDescription: string; evidence: string; }[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentRowId, setCurrentRowId] = useState<number | null>(null);
  const [gapText, setGapText] = useState("");
  const selectedControl = useSelector(selectSelectedControl);
  const deviceRefKey = useSelector(selectedDeviceKey);

  const handleAddDescription = (rowId: number) => {
    
    const selectedRow = gapRows.find(row => row.id === rowId);
    setGapText(selectedRow?.gapDescription || "");
    setCurrentRowId(rowId);
    setModalOpen(true);
  };
  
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
        evidence: "Attached evidence",
      };
      setGapRows((prev) => [...prev, newGap]);
    }
    
  };

  const handleDeleteGap = (id: number) => {
    setGapRows((prev) => prev.filter((gap) => gap.id !== id));
  };

  
  const renderContent = () => {
    switch (selectedButton) {
      case "Evidence":
        return (
          <Box>
            <Typography variant="h6" className={style.heading}>
              Evidences
            </Typography>
            <Typography variant="body2" className={style.subText}>
              The following evidences have been accumulated.
            </Typography>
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
              columns={gapEvidenceColumns(handleDeleteGap, handleAddDescription)}
              data={gapRows}
              onRowClick={(row) => console.log("hellow",row)}
              idField="id"
            />
            <button
            className={style.addDeviceButton}
            onClick={handleAddGap}
          >
            + Add gap
          </button>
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
          onClick={() => handleButtonSelect("Identified gaps")}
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
        {/* <OpenInFullIcon
          className={style.expandIcon}
          onClick={toggleHeight}
          titleAccess={isExpanded ? "Collapse Panel" : "Expand Panel"}
        /> */}
      </div>
      <div className={style.panelContent}>{renderContent()}</div>
    </div>
  );
};

export default ExpandablePanel;
