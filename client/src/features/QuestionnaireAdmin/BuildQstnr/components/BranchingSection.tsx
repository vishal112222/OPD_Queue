import {
  Box,
  Typography,
  Select,
  MenuItem,
  IconButton,
  Slide,
  Paper,
  Divider,
  Button,
  AccordionSummary,
  AccordionDetails,
  Accordion,
  FormControl,
  TextField,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
} from "@mui/material";
import styles from "../BuildQstnr.module.css";
import { Add, Close, ExpandMore, Delete } from "@mui/icons-material";
import useBuildQstnr from "../useBuildQstnr";
import PrimaryButton from "../../../../common/ui/PrimaryButton";

const BranchingSection = ({ isOpen = false, onClose }) => {
  const {
    addRule,
    handlePublish,
    handleOperatorChange,
    handleNextQuestionChange,
    handleValueChange,
    questionList,
    selectedQuestion,
    handleAlwaysGoToChange,
    addMoreRule,
    rulesForFormBranching,
    selectedValues,
    removeRule,
    selectedOperator,
    addMoreConditions,
    ruleConditions,
    handleOperationChange,
    selectedOperation,
  } = useBuildQstnr();
  console.log(
    "____________________________________>>>>>>>>>>>>",
    selectedValues
  );
  console.log("Seleted Question", selectedQuestion);
  return (
    <Slide direction="left" in={isOpen} mountOnEnter unmountOnExit>
      <Paper
        elevation={3}
        sx={{
          position: "fixed",
          right: 0,
          top: 0,
          width: "50vw",
          height: "100vh",
          zIndex: 1200,
          bgcolor: "background.paper",
          overflowY: "auto",
        }}
      >
        <Box sx={{ justifyContent: "center" }}>
          <Box
            sx={{
              p: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", gap: 1, alignItems: "center" }}>
              <Typography
                variant="h3"
                sx={{ borderBottom: "2px solid #DB1F42", mr: 2 }}
              >
                Conditional Logic
              </Typography>
              <Typography variant="subtitle1" color="text.secondary">
                Visual Flow
              </Typography>
            </Box>
            <IconButton
              sx={{ position: "absolute", top: 8, right: 8 }}
              onClick={onClose}
            >
              <Close />
            </IconButton>
          </Box>
        </Box>
        <Divider sx={{ mb: 2 }} />

        <Box sx={{ p: 2 }}>
          {rulesForFormBranching.map((rule, index) => (
            <Accordion key={index} sx={{ m: 2, borderRadius: "20px" }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h4">Rule {index + 1}</Typography>
                <IconButton
                  sx={{ marginLeft: "auto" }}
                  onClick={() => removeRule(index)}
                >
                  <Delete />
                </IconButton>
              </AccordionSummary>
              <AccordionDetails>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography variant="h3">If</Typography>
                  <TextField
                    disabled
                    variant="outlined"
                    value={selectedQuestion?.text}
                    sx={{
                      borderRadius: "50px",
                      height: "40px",
                      flex: 1,
                      "& .MuiOutlinedInput-root": {
                        borderRadius: "50px",
                        height: "40px",
                      },
                    }}
                  />
                </Box>
                <Box>
                  {ruleConditions.length > 0 &&
                    ruleConditions.map((condition, index) => (
                      <Box key={index}>
                        <Box sx={{ display: "flex", gap: 2, mt: 3, mb: 2 }}>
                      <Select
                        displayEmpty
                        value={selectedOperator}
                        onChange={(event) => handleOperatorChange(event)}
                        IconComponent={ExpandMore}
                        sx={{
                          borderRadius: "50px",
                          height: "40px",
                          width: "30%",
                        }}
                      >
                        <MenuItem value="EQUALS">Is</MenuItem>
                            <MenuItem value="CONTAINS_ANY">
                              Contains any
                            </MenuItem>
                            <MenuItem value="CONTAINS_ALL">
                              Contains all
                            </MenuItem>
                      </Select>

                      <Select
                        multiple={selectedOperator !== "EQUALS"}
                        displayEmpty
                            value={selectedValues}
                            onChange={handleValueChange}
                        IconComponent={ExpandMore}
                        disabled={!selectedOperator}
                            sx={{
                              borderRadius: "50px",
                              height: "40px",
                              flex: 1,
                            }}
                        renderValue={(selected) =>
                          selected.length > 0 && selectedQuestion
                            ? selected.map((item) => item.value).join(", ")
                            : "Select options"
                        }
                      >
                            {selectedQuestion?.choices.map((option) => (
                              <MenuItem key={option.value} value={option}>
                            {selectedOperator !== "EQUALS" && (
                              <Checkbox
                                    checked={selectedValues.includes(option)}
                              />
                            )}
                            {option.value}
                          </MenuItem>
                        ))}
                      </Select>
                        </Box>

                        {ruleConditions.length > 1 && (
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              mb: 2,
                            }}
                          >
                            <FormControl>
                              <RadioGroup
                                row
                                aria-labelledby="demo-radio-buttons-group-label"
                                name="radio-buttons-group"
                                value={selectedOperation}
                                onChange={(event) =>
                                  handleOperationChange(event)
                                }
                              >
                                <FormControlLabel
                                  value="AND"
                                  control={<Radio />}
                                  label="And"
                                />
                              </RadioGroup>
                            </FormControl>
                          </Box>
                        )}
                    </Box>
                  ))}
                </Box>
                <Button
                  sx={{ fontWeight: "600", fontSize: "12px" }}
                  startIcon={<Add />}
                  onClick={addMoreConditions}
                >
                  Add Condition
                </Button>
                <Divider sx={{ mb: 2 }} />
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Typography variant="body1">Then Go To</Typography>
                  <Select
                    displayEmpty
                    onChange={handleNextQuestionChange}
                    IconComponent={ExpandMore}
                    sx={{ borderRadius: "50px", height: "40px", flex: 1 }}
                  >
                    {questionList.map((question) => (
                      <MenuItem key={question._id} value={question._id}>
                        {question.text}
                      </MenuItem>
                    ))}
                  </Select>
                </Box>
                <PrimaryButton
                  children="Save rule"
                  className={styles.SaveRulebtn}
                  onClick={addRule}
                />
              </AccordionDetails>
            </Accordion>
          ))}

          <Box sx={{ p: 3 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Typography variant="body1">Other cases</Typography>
              <Select
                onChange={(event) => handleAlwaysGoToChange(event)}
                displayEmpty
                IconComponent={ExpandMore}
                sx={{ borderRadius: "50px", height: "40px", flex: 1 }}
                value={selectedQuestion?.alwaysGoTo || ""}
              >
                {questionList.map((question) => (
                  <MenuItem key={question._id} value={question._id}>
                    {question.text}
                  </MenuItem>
                ))}
              </Select>
            </Box>
            <Box
              sx={{ display: "flex", justifyContent: "space-between", mt: 2 }}
            >
              <Button
                startIcon={<Add />}
                onClick={addMoreRule}
                sx={{
                  color: "#DB1F42",
                  textTransform: "none",
                  fontSize: "12px",
                  mt: 2,
                }}
              >
                Add Rule
              </Button>
              <PrimaryButton
                children="Publish"
                className={styles.rulePublishbtn}
                onClick={handlePublish}
              />
            </Box>
          </Box>
        </Box>
      </Paper>
    </Slide>
  );
};

export default BranchingSection;
