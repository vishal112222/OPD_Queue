import style from "./AssessmentComponents.module.css";
import { Box, Typography } from "@mui/material";
import Evidence from "./Evidence";
import useExpandPanel from "../useExpandPanel";
import QuestionNavigator from "./QuestionNavigator";
import EnhancedTable from "../../../../../common/ui/EnhancedTable";
import { gapEvidenceColumns } from "./EvidenceColumns";
import GapDescriptionModal from "./gapModel";
import PrimaryButton from "../../../../../common/ui/PrimaryButton";
import { useGapEvidenceOptions } from "./useGapEvidenceOptions";
import { Expand, Minimize } from "lucide-react";
import { useState } from "react";

const ExpandablePanel = () => {
  const {
    selectedButton,
    handleButtonSelect,
    assessmentQuestions,
    modalOpen,
    gapRows,
    gapText,
    gapTitle,
    setGapTitle,
    setGapText,
    handleSave,
    handleOnChangeStatus,
    handleOnChange,
    handleDeleteGap,
    handleAddGap,
    handleAddDescription,
    setModalOpen,
    newEvidenceOptions,
    oldEvidenceOptions,
    handleModalSave,
  } = useExpandPanel();
  const { statusOptions, fetchEvidenceOptions } = useGapEvidenceOptions();
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };
  const renderContent = () => {
    switch (selectedButton) {
      case "Evidence":
        return (
          <Box>
            <Evidence />
          </Box>
        );

      case "Identified gaps":
        return (
          <Box>
            <GapDescriptionModal
              open={modalOpen}
              description={gapText}
              title={gapTitle}
              onTitleChange={setGapTitle}
              onChange={setGapText}
              onClose={() => setModalOpen(false)}
              onSave={handleModalSave}
            />
            <div className={style.tablecontainer}>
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
            </div>
            <Box className={style.adddapbox}>
              <button className={style.addDeviceButton} onClick={handleAddGap}>
                + Add gap
              </button>

              <PrimaryButton onClick={handleSave}>Save</PrimaryButton>
            </Box>
          </Box>
        );

      case "All assessment Questions":
        return (
          <Box>
            {assessmentQuestions?.length > 0 ? (
              <QuestionNavigator assessmentQuestions={assessmentQuestions} />
            ) : (
              <Typography variant="body2">No questions available.</Typography>
            )}
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <>
      {isExpanded && (
        <>
          <style>{`
            .MuiMenu-root,
            .MuiPaper-root.MuiMenu-paper,
            .MuiPopover-root {
              z-index: 3000 !important;
            }
          `}</style>
          <div className={style.backdrop} onClick={toggleExpand}></div>
        </>
      )}
      <div
        className={isExpanded ? style.expandablePanel : style.collapsedPanel}
      >
        <div className={style.panelHeader}>
          <div
            className={`${style.tabButton1} ${
              selectedButton === "Evidence" ? style.activeTab : ""
            }`}
            onClick={() => handleButtonSelect("Evidence")}
          >
            Evidence
          </div>

          <div
            className={`${style.tabButton} ${
              selectedButton === "All assessment Questions"
                ? style.activeTab
                : ""
            }`}
            onClick={() => handleButtonSelect("All assessment Questions")}
          >
            All Assessment Questions
          </div>

          <div
            className={`${style.tabButton} ${
              selectedButton === "Identified gaps" ? style.activeTab : ""
            }`}
            onClick={async () => {
              handleButtonSelect("Identified gaps");
              await fetchEvidenceOptions();
            }}
          >
            Identified Gaps
            {gapRows.length > 0 && (
              <span className={style.badge}>{gapRows.length}</span>
            )}
          </div>

          <div className={style.expandIcon} onClick={toggleExpand}>
            {isExpanded ? <Minimize /> : <Expand />}
          </div>
        </div>
        <div className={style.panelContent}>{renderContent()}</div>
      </div>
    </>
  );
};

export default ExpandablePanel;
