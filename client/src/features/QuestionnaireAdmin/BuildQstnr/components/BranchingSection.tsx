import {
  Box,
  Typography,
  Select,
  MenuItem,
  Slide,
  Paper,
  Divider,
  Button,
  AccordionSummary,
  AccordionDetails,
  Accordion,
  TextField,
  Checkbox,
} from "@mui/material";
import styles from "./BranchingSection.module.css";
import { Add, Close, ExpandMore } from "@mui/icons-material";
import useBuildQstnr from "../useBuildQstnr";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  setSelectedOperator,
  setSelectedValues,
  setSelectedNextQuestion,
  setSelectedOperation,
} from "../../../../redux/qstnrQuestion";
import { BranchingSectionProps } from "../../../../redux/qstnrQuestion";
import { Pen, Plus, Trash2 } from "lucide-react";

const BranchingSection = ({
  isOpen = false,
  onClose,
}: BranchingSectionProps) => {
  const {
    addRule,
    updateRule,
    handlePublish,
    handleOperatorChange,
    handleNextQuestionChange,
    handleValueChange,
    questionList,
    selectedQuestion,
    handleAlwaysGoToChange,
    rulesForFormBranching,
    selectedValues,
    removeRule,
    selectedOperator,
    handleOperationChange,
    selectedNextQuestion,
  } = useBuildQstnr();

  const [editingRuleIndex, setEditingRuleIndex] = useState<number | null>(null);
  const [additionalConditions, setAdditionalConditions] = useState<
    Array<{
      operator: string;
      values: Array<{ _id: string; value: string }>;
    }>
  >([]);

  const dispatch = useDispatch();

  const handleAddCondition = () => {
    setAdditionalConditions([
      ...additionalConditions,
      {
        operator: "EQUALS",
        values: [],
      },
    ]);
  };

  const handleRemoveCondition = (index: number) => {
    const newConditions = [...additionalConditions];
    newConditions.splice(index, 1);
    setAdditionalConditions(newConditions);
  };

  const handleConditionOperatorChange = (index: number, value: string) => {
    const newConditions = [...additionalConditions];
    newConditions[index] = {
      ...newConditions[index],
      operator: value,
    };
    setAdditionalConditions(newConditions);
  };

  const handleConditionValueChange = (
    index: number,
    value: string | string[]
  ) => {
    const newConditions = [...additionalConditions];
    newConditions[index] = {
      ...newConditions[index],
      values: Array.isArray(value)
        ? value.map((v) => ({ _id: Date.now().toString(), value: v }))
        : [{ _id: Date.now().toString(), value }],
    };
    setAdditionalConditions(newConditions);
  };

  const handleEditRule = (index: number) => {
    setEditingRuleIndex(index);
    const rule = rulesForFormBranching[index];
    const condition = rule.conditions[0];
    // Set form values to match the rule being edited
    handleOperatorChange({ target: { value: condition.operator } });
    // Handle the value based on operator type
    if (condition.operator === "EQUALS") {
      // For EQUALS, we need to find the matching choice and set it as a single value
      const choice = selectedQuestion?.choices?.find((c) => {
        if (!condition.value) return false;
        const conditionValue = Array.isArray(condition.value)
          ? condition.value[0]
          : condition.value;
        return (
          c.value ===
          (typeof conditionValue === "string"
            ? conditionValue
            : (conditionValue as { value: string }).value)
        );
      });
      if (choice) {
        handleValueChange({
          target: {
            value: choice.value,
          },
        });
      }
    } else {
      // For CONTAINS_ANY/ALL, we need to handle multiple values
      const values = Array.isArray(condition.value)
        ? condition.value.map((v) =>
            typeof v === "string" ? v : (v as { value: string }).value
          )
        : [condition.value];

      // Find all matching choices
      const choices =
        selectedQuestion?.choices?.filter((c) => values.includes(c.value)) ||
        [];

      // Set the selected values
      handleValueChange({
        target: {
          value: choices.map((c) => c.value),
        },
      });

      // If there are additional conditions, set them up
      if (rule.conditions.length > 1) {
        const additionalConditions = rule.conditions.slice(1).map((cond) => ({
          operator: cond.operator,
          values: Array.isArray(cond.value)
            ? cond.value.map((v) =>
                typeof v === "string"
                  ? { _id: Date.now().toString(), value: v }
                  : {
                      _id: (v as { _id?: string })._id || Date.now().toString(),
                      value: (v as { value: string }).value,
                    }
              )
            : [{ _id: Date.now().toString(), value: cond.value }],
        }));
        setAdditionalConditions(additionalConditions);
      }
    }
    handleNextQuestionChange({
      target: { value: rule.next },
    } as React.ChangeEvent<HTMLInputElement>);
    handleOperationChange({
      target: { value: rule.operation },
    } as React.ChangeEvent<HTMLInputElement>);
  };

  const handleSaveRule = () => {
    if (
      !selectedQuestion ||
      !selectedOperator ||
      !selectedNextQuestion ||
      !selectedValues.length
    ) {
      return;
    }
    // Create the primary condition
    const primaryCondition = {
      questionId: selectedQuestion._id || "",
      operator: selectedOperator,
      value: selectedValues,
    };
    // Create additional conditions if any
    const additionalConditionsList =
      additionalConditions?.map((cond) => ({
        questionId: selectedQuestion._id || "",
        operator: cond.operator,
        value: cond.values,
      })) || [];

    // Combine all conditions
    const allConditions = [primaryCondition, ...additionalConditionsList];

    // Create the event object with all conditions
    const event = {
      target: {
        value: {
          conditions: allConditions.map((condition) => ({
            ...condition,
            value: condition.value.map((choice) => choice.value),
          })),
          next: selectedNextQuestion,
          operation: "AND",
          alwaysGoto: null,
        },
      },
    };
    if (editingRuleIndex !== null) {
      updateRule(editingRuleIndex, event);
      setEditingRuleIndex(null);
    } else {
      addRule(event);
    }
    // Reset all form fields
    setAdditionalConditions([]);
    dispatch(setSelectedOperator(""));
    dispatch(setSelectedValues([]));
    dispatch(setSelectedNextQuestion(""));
    dispatch(setSelectedOperation(""));
  };

  const handleAddRule = () => {
    // Reset all form fields when starting to add a new rule
    setEditingRuleIndex(null);
    setAdditionalConditions([]);
    dispatch(setSelectedOperator(""));
    dispatch(setSelectedValues([]));
    dispatch(setSelectedNextQuestion(""));
    dispatch(setSelectedOperation(""));
  };

  const handlePublishAndClose = () => {
    // Call the original handlePublish from useBuildQstnr
    handlePublish();
    // Close the branching section
    onClose?.();
  };

  return (
    <Slide direction="left" in={isOpen} mountOnEnter unmountOnExit>
      <Paper elevation={3} className={styles.branchingSectionContainer}>
        <Box>
          <Box className={styles.branchingSectionHeader}>
            <Box className={styles.branchingSectionHeaderText}>
              <Typography className={styles.ConditionalLogicText}>
                Conditional Logic
              </Typography>
              <Typography className={styles.VisualText}>Visual Flow</Typography>
            </Box>

            <Close className={styles.closeIcon} onClick={onClose} />
          </Box>
        </Box>
        <Divider />

        <Box>
          <Accordion className={styles.accordion}>
            <AccordionSummary
              expandIcon={<ExpandMore />}
              onClick={handleAddRule}
            >
              <Typography variant="h4" className={styles.accordionText}>
                {editingRuleIndex !== null ? "Edit Rule" : "Add New Rule"}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Box className={styles.ifRow}>
                <Typography variant="h3" className={styles.accordionText}>
                  If
                </Typography>
                <TextField
                  disabled
                  variant="outlined"
                  value={selectedQuestion?.text}
                  className={styles.textFieldRounded}
                />
              </Box>
              <Box className={styles.thenRow}>
                <Select
                  displayEmpty
                  value={selectedOperator}
                  onChange={(event) => {
                    handleOperatorChange(event);
                    if (event.target.value !== "CONTAINS_ANY") {
                      setAdditionalConditions([]);
                    }
                  }}
                  IconComponent={ExpandMore}
                  className={styles.selectRounded}
                >
                  <MenuItem value="EQUALS">Is (Exact Match)</MenuItem>
                  <MenuItem value="CONTAINS_ANY">Contains any</MenuItem>
                  <MenuItem value="CONTAINS_ALL">Contains all</MenuItem>
                </Select>

                <Select
                  multiple={
                    selectedOperator === "CONTAINS_ANY" ||
                    selectedOperator === "CONTAINS_ALL"
                  }
                  displayEmpty
                  value={selectedValues.map((val) => val.value)}
                  onChange={handleValueChange}
                  IconComponent={ExpandMore}
                  disabled={!selectedOperator}
                  className={styles.selectWide}
                  renderValue={(selected) =>
                    Array.isArray(selected) &&
                    selected.length > 0 &&
                    selectedQuestion
                      ? selected.join(", ")
                      : "Select options"
                  }
                >
                  {selectedQuestion?.choices?.map((option) => (
                    <MenuItem
                      key={option._id}
                      value={option.value}
                      onClick={(e) => {
                        if (
                          selectedOperator === "CONTAINS_ANY" ||
                          selectedOperator === "CONTAINS_ALL"
                        ) {
                          e.preventDefault();
                        }
                      }}
                    >
                      {selectedOperator === "CONTAINS_ANY" ||
                      selectedOperator === "CONTAINS_ALL" ? (
                        <Checkbox
                          checked={selectedValues.some(
                            (val) => val.value === option.value
                          )}
                          onChange={(e) => {
                            e.stopPropagation();
                            const newValue = selectedValues.some(
                              (val) => val.value === option.value
                            )
                              ? selectedValues.filter(
                                  (val) => val.value !== option.value
                                )
                              : [
                                  ...selectedValues,
                                  { _id: option._id, value: option.value },
                                ];
                            handleValueChange({
                              target: { value: newValue.map((v) => v.value) },
                            });
                          }}
                        />
                      ) : null}
                      <span>{option.value}</span>
                    </MenuItem>
                  ))}
                </Select>
              </Box>

              {/* Additional Conditions Section */}
              {selectedOperator === "CONTAINS_ANY" && (
                <>
                  {additionalConditions.map((condition, idx) => (
                    <Box
                      key={idx}
                      className={styles.additionalConditionWrapper}
                    >
                      <Typography
                        variant="body1"
                        className={styles.accordionText}
                      >
                        AND
                      </Typography>
                      <Select
                        displayEmpty
                        value={condition.operator}
                        onChange={(event) =>
                          handleConditionOperatorChange(idx, event.target.value)
                        }
                        IconComponent={ExpandMore}
                        className={styles.addConditionButton}
                      >
                        <MenuItem value="EQUALS">Is (Exact Match)</MenuItem>
                        <MenuItem value="CONTAINS_ANY">Contains any</MenuItem>
                        <MenuItem value="CONTAINS_ALL">Contains all</MenuItem>
                      </Select>

                      <Select
                        multiple={
                          condition.operator === "CONTAINS_ANY" ||
                          condition.operator === "CONTAINS_ALL"
                        }
                        displayEmpty
                        value={condition.values?.map((val) => val?.value) || []}
                        onChange={(event) =>
                          handleConditionValueChange(idx, event.target.value)
                        }
                        IconComponent={ExpandMore}
                        className={styles.containeButton}
                        renderValue={(selected) =>
                          Array.isArray(selected) && selected.length > 0
                            ? selected.join(", ")
                            : "Select options"
                        }
                      >
                        {selectedQuestion?.choices?.map((option) => (
                          <MenuItem key={option._id} value={option.value}>
                            {(condition.operator === "CONTAINS_ANY" ||
                              condition.operator === "CONTAINS_ALL") && (
                              <Checkbox
                                checked={
                                  condition.values?.some(
                                    (val) => val?.value === option.value
                                  ) || false
                                }
                                onChange={(e) => {
                                  e.stopPropagation();
                                  const newValue = condition.values?.some(
                                    (val) => val?.value === option.value
                                  )
                                    ? condition.values.filter(
                                        (val) => val?.value !== option.value
                                      )
                                    : [
                                        ...(condition.values || []),
                                        {
                                          _id: option._id,
                                          value: option.value,
                                        },
                                      ];
                                  handleConditionValueChange(
                                    idx,
                                    newValue.map((v) => v?.value || "")
                                  );
                                }}
                              />
                            )}
                            <span>{option.value}</span>
                          </MenuItem>
                        ))}
                      </Select>

                      <Trash2
                        size={20}
                        onClick={() => handleRemoveCondition(idx)}
                      />
                    </Box>
                  ))}
                  <span
                    onClick={handleAddCondition}
                    className={styles.addConditionButtonPlus}
                  >
                    <Plus size={12} />
                    Add Condition
                  </span>
                </>
              )}

              <Divider className={styles.divider} />
              <Box className={styles.thenShowDropdown}>
                <Typography variant="body1" className={styles.accordionText}>
                  Then Show
                </Typography>
                <Select
                  displayEmpty
                  value={selectedNextQuestion || ""}
                  onChange={handleNextQuestionChange}
                  IconComponent={ExpandMore}
                  className={styles.thenShowDropdownValues}
                >
                  {(Array.isArray(questionList) ? questionList : []).map(
                    (question) => (
                      <MenuItem key={question._id} value={question._id}>
                        {question.text}
                      </MenuItem>
                    )
                  )}
                </Select>
              </Box>
              <PrimaryButton
                children={
                  editingRuleIndex !== null ? "Update Rule" : "Add Rule"
                }
                onClick={handleSaveRule}
              />
            </AccordionDetails>
          </Accordion>
          <Divider className={styles.divider} />
          {rulesForFormBranching.map((rule, index) => (
            <Accordion key={index} className={styles.rulesForFormBranching}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography variant="h4">Rule {index + 1}</Typography>
                <Box className={styles.rulesBox}>
                  <Pen size={20} onClick={() => handleEditRule(index)} />

                  <Trash2 size={20} onClick={() => removeRule(index)} />
                </Box>
              </AccordionSummary>
              <AccordionDetails>
                <Box className={styles.AccordionDetailsIf}>
                  <Typography variant="h3">If</Typography>
                  <TextField
                    disabled
                    variant="outlined"
                    value={selectedQuestion?.text}
                    className={styles.textFieldRounded}
                  />
                </Box>
                <Box>
                  {rule.conditions.map((condition, conditionIndex) => (
                    <Box key={conditionIndex}>
                      <Box className={styles.AccordionDetailsCondition}>
                        <Select
                          displayEmpty
                          value={
                            editingRuleIndex === index
                              ? selectedOperator
                              : condition.operator
                          }
                          onChange={(event) => {
                            handleOperatorChange(event);
                            if (event.target.value !== "CONTAINS_ANY") {
                              setAdditionalConditions([]);
                            }
                          }}
                          disabled={editingRuleIndex !== index}
                          IconComponent={ExpandMore}
                          className={styles.conditionDropdownMenu}
                        >
                          <MenuItem value="EQUALS">Is (Exact Match)</MenuItem>
                          <MenuItem value="CONTAINS_ANY">Contains any</MenuItem>
                          <MenuItem value="CONTAINS_ALL">Contains all</MenuItem>
                        </Select>

                        <Select
                          multiple={
                            editingRuleIndex === index
                              ? selectedOperator === "CONTAINS_ANY" ||
                                selectedOperator === "CONTAINS_ALL"
                              : condition.operator === "CONTAINS_ANY" ||
                                condition.operator === "CONTAINS_ALL"
                          }
                          displayEmpty
                          value={
                            editingRuleIndex === index
                              ? selectedValues.map((val) => val.value)
                              : Array.isArray(condition.value)
                              ? condition.value.map((v) =>
                                  typeof v === "string"
                                    ? v
                                    : (v as { value: string }).value
                                )
                              : [condition.value]
                          }
                          onChange={handleValueChange}
                          disabled={editingRuleIndex !== index}
                          IconComponent={ExpandMore}
                          className={styles.conditionsDropdownMenuValue}
                          renderValue={(selected) =>
                            Array.isArray(selected) && selected.length > 0
                              ? selected.join(", ")
                              : "Select options"
                          }
                        >
                          {selectedQuestion?.choices?.map((option) => (
                            <MenuItem
                              key={option._id}
                              value={option.value}
                              onClick={(e) => {
                                if (
                                  selectedOperator === "CONTAINS_ANY" ||
                                  selectedOperator === "CONTAINS_ALL"
                                ) {
                                  e.preventDefault();
                                }
                              }}
                            >
                              {(selectedOperator === "CONTAINS_ANY" ||
                                selectedOperator === "CONTAINS_ALL") &&
                              editingRuleIndex === index ? (
                                <Checkbox
                                  checked={selectedValues.some(
                                    (val) => val.value === option.value
                                  )}
                                  onChange={(e) => {
                                    e.stopPropagation();
                                    const newValue = selectedValues.some(
                                      (val) => val.value === option.value
                                    )
                                      ? selectedValues.filter(
                                          (val) => val.value !== option.value
                                        )
                                      : [
                                          ...selectedValues,
                                          {
                                            _id: option._id,
                                            value: option.value,
                                          },
                                        ];
                                    handleValueChange({
                                      target: {
                                        value: newValue.map((v) => v.value),
                                      },
                                    });
                                  }}
                                />
                              ) : null}
                              <span>{option.value}</span>
                            </MenuItem>
                          ))}
                        </Select>
                      </Box>

                      {/* Additional Conditions Section for Existing Rules */}
                      {editingRuleIndex === index &&
                        selectedOperator === "CONTAINS_ANY" && (
                          <>
                            {additionalConditions.map((cond, idx) => (
                              <Box
                                key={idx}
                                className={styles.AccordionDetailsContainAny}
                              >
                                <Typography
                                  variant="body1"
                                  className={styles.accordionText}
                                >
                                  AND
                                </Typography>
                                <Select
                                  displayEmpty
                                  value={cond.operator}
                                  onChange={(event) =>
                                    handleConditionOperatorChange(
                                      idx,
                                      event.target.value
                                    )
                                  }
                                  IconComponent={ExpandMore}
                                  className={styles.conditionDropdownMenu}
                                >
                                  <MenuItem value="EQUALS">
                                    Is (Exact Match)
                                  </MenuItem>
                                  <MenuItem value="CONTAINS_ANY">
                                    Contains any
                                  </MenuItem>
                                  <MenuItem value="CONTAINS_ALL">
                                    Contains all
                                  </MenuItem>
                                </Select>

                                <Select
                                  multiple={
                                    cond.operator === "CONTAINS_ANY" ||
                                    cond.operator === "CONTAINS_ALL"
                                  }
                                  displayEmpty
                                  value={
                                    cond.values?.map((val) => val?.value) || []
                                  }
                                  onChange={(event) =>
                                    handleConditionValueChange(
                                      idx,
                                      event.target.value
                                    )
                                  }
                                  IconComponent={ExpandMore}
                                  className={styles.thenShowDropdownValues}
                                  renderValue={(selected) =>
                                    Array.isArray(selected) &&
                                    selected.length > 0
                                      ? selected.join(", ")
                                      : "Select options"
                                  }
                                >
                                  {selectedQuestion?.choices?.map((option) => (
                                    <MenuItem
                                      key={option._id}
                                      value={option.value}
                                    >
                                      {(cond.operator === "CONTAINS_ANY" ||
                                        cond.operator === "CONTAINS_ALL") && (
                                        <Checkbox
                                          checked={
                                            cond.values?.some(
                                              (val) =>
                                                val?.value === option.value
                                            ) || false
                                          }
                                          onChange={(e) => {
                                            e.stopPropagation();
                                            const newValue = cond.values?.some(
                                              (val) =>
                                                val?.value === option.value
                                            )
                                              ? cond.values.filter(
                                                  (val) =>
                                                    val?.value !== option.value
                                                )
                                              : [
                                                  ...(cond.values || []),
                                                  {
                                                    _id: option._id,
                                                    value: option.value,
                                                  },
                                                ];
                                            handleConditionValueChange(
                                              idx,
                                              newValue.map(
                                                (v) => v?.value || ""
                                              )
                                            );
                                          }}
                                        />
                                      )}
                                      <span>{option.value}</span>
                                    </MenuItem>
                                  ))}
                                </Select>

                                <Trash2
                                  size={20}
                                  onClick={() => handleRemoveCondition(idx)}
                                />
                              </Box>
                            ))}

                            <span onClick={handleAddCondition}>
                              <Add />
                              Add Condition
                            </span>
                            <Button
                              variant="outlined"
                              onClick={handleAddCondition}
                              startIcon={<Add />}
                              className={styles.addConditionButtonPlus}
                            >
                              Add Condition
                            </Button>
                          </>
                        )}
                    </Box>
                  ))}
                </Box>
                <Divider className={styles.divider} />
                <Box className={styles.AccordionThenGoTo}>
                  <Typography variant="body1" className={styles.accordionText}>
                    Then Show
                  </Typography>
                  <Select
                    displayEmpty
                    value={
                      editingRuleIndex === index
                        ? selectedNextQuestion
                        : rule.next
                    }
                    onChange={handleNextQuestionChange}
                    disabled={editingRuleIndex !== index}
                    IconComponent={ExpandMore}
                    className={styles.thenGoToSelect}
                  >
                    {(Array.isArray(questionList) ? questionList : []).map(
                      (question) => (
                        <MenuItem key={question._id} value={question._id}>
                          {question.text}
                        </MenuItem>
                      )
                    )}
                  </Select>
                </Box>
                {editingRuleIndex === index && (
                  <Box className={styles.editingRuleIndexGoTo}>
                    <PrimaryButton
                      children="Cancel"
                      onClick={() => setEditingRuleIndex(null)}
                    />

                    <PrimaryButton
                      children="Update Rule"
                      onClick={handleSaveRule}
                    />
                  </Box>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
          <Divider className={styles.divider} />

          <Box className={styles.otherCasesContainer}>
            <Box className={styles.otherCasesInnerConatiner}>
              <Typography variant="body1" className={styles.accordionText}>
                Other cases
              </Typography>
              <Select
                onChange={(event) => handleAlwaysGoToChange(event)}
                displayEmpty
                IconComponent={ExpandMore}
                className={styles.otherCasesInnerSelect}
                value={selectedQuestion?.alwaysGoTo || ""}
              >
                {(Array.isArray(questionList) ? questionList : []).map(
                  (question) => (
                    <MenuItem key={question._id} value={question._id}>
                      {question.text}
                    </MenuItem>
                  )
                )}
              </Select>
            </Box>
            <Box className={styles.PublishConatiner}>
              <PrimaryButton
                children="Publish"
                onClick={handlePublishAndClose}
              />
            </Box>
          </Box>
        </Box>
      </Paper>
    </Slide>
  );
};

export default BranchingSection;
