import React, { useState } from "react";
import {
  Box,
  Typography,
  Switch,
  Button,
  FormControlLabel,
  Paper,
  Divider,
  Select,
  MenuItem,
} from "@mui/material";
import { CheckBox, Image, AutoFixHigh, ExpandMore } from "@mui/icons-material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import BranchingSection from "./BranchingSection";
import useBuildQstnr from "../useBuildQstnr";

const QuestionSettings = () => {
  const { selectedQuestion, handleAlwaysGoToChange, questionList } =
    useBuildQstnr();
  const [multipleSelection, setMultipleSelection] = useState(false);
  const [isLogicOpen, setIsLogicOpen] = useState(false);
  const handleMultipleSelectionChange = (event: {
    target: { checked: boolean | ((prevState: boolean) => boolean) };
  }) => {
    setMultipleSelection(event.target.checked);
  };

  return (
    <>
      <Paper
        sx={{
          p: 3,
          maxWidth: 350,
          height: "100vh",
          backgroundColor: "#F5F5F5",
        }}
      >
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h2"
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
          >
            <CheckBox fontSize="small" />
            Question Settings
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Button
            startIcon={<Image />}
            sx={{
              color: "#DB1F42",
              textTransform: "none",
              fontSize: "12px",
              mb: 2,
            }}
          >
            + Add an Image or Video
          </Button>
          <Divider sx={{ mb: 2 }} />
          <FormControlLabel
            control={
              <Switch
                checked={multipleSelection}
                onChange={handleMultipleSelectionChange}
                color="primary"
              />
            }
            label="Allow Multiple Selection"
            labelPlacement="start"
            sx={{ width: "100%", justifyContent: "space-between", ml: 0 }}
          />
        </Box>
        <Divider sx={{ mb: 2 }} />

        <Box>
          <Typography
            variant="h3"
            sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}
          >
            <AutoFixHigh fontSize="small" />
            Logic
          </Typography>
          <Divider sx={{ mb: 2 }} />

          {selectedQuestion && (
            <Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {!["single_choice", "multiple_choice"].includes(
                  selectedQuestion.type
                ) && (
                  <Select
                    onChange={(event) => handleAlwaysGoToChange(event)}
                    displayEmpty
                    IconComponent={ExpandMore}
                    sx={{ borderRadius: "50px", height: "40px", flex: 1 }}
                    value={selectedQuestion?.alwaysGoTo || ""}
                  >
                    <MenuItem value="" disabled>
                      Always go to
                    </MenuItem>
                    {questionList.map((question) => (
                      <MenuItem key={question._id} value={question._id}>
                        {question.text}
                      </MenuItem>
                    ))}
                  </Select>
                )}
              </Box>
              {["single_choice", "multiple_choice"].includes(
                selectedQuestion.type
              ) && (
                <Button
                  startIcon={<VisibilityIcon />}
                  onClick={() => setIsLogicOpen(true)}
                  sx={{
                    color: "#DB1F42",
                    textTransform: "none",
                    fontSize: "12px",
                    mt: 2,
                  }}
                >
                  View Rules
                </Button>
              )}
            </Box>
          )}
        </Box>
      </Paper>
      <BranchingSection
        isOpen={isLogicOpen}
        onClose={() => setIsLogicOpen(false)}
      />
    </>
  );
};

export default QuestionSettings;
