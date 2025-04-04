import React, { useEffect, useState } from "react";
import axios from "axios";
import TextInput from "../../../../common/ui/TextInput";
import styles from "../../ProjectManagement.module.css";
import {
  Radio,
  Typography,
  FormControlLabel,
  Autocomplete,
  TextField,
} from "@mui/material";
import {
  NewProject,
  auditEntity,
} from "../../../../redux/createNewProjectSlice";
import {
  getAssessedEntities,
  AssessedEntity,
} from "../../../../api/assessedEntity";

interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: <K extends keyof NewProject>(
    field: K,
    value: NewProject[K]
  ) => void;
}

const AssessedEntityDetails: React.FC<ProjectDetailsProps> = ({
  formData,
  handleChange,
}) => {
  const [assessedEntities, setAssessedEntities] = useState<AssessedEntity[]>(
    []
  );
  const [selectedEntity, setSelectedEntity] = useState<AssessedEntity | null>(
    null
  );
  const [manualEntryMode, setManualEntryMode] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const updateAuditEntity = <K extends keyof auditEntity>(
    field: K,
    value: auditEntity[K]
  ) => {
    handleChange("auditEntity", {
      ...formData.auditEntity,
      [field]: value ?? "",
    } as auditEntity);
  };

  useEffect(() => {
    if (formData.isSameEntity) {
      handleChange("auditEntity", {
        assessedEntityname: formData.client,
        assessedDba: formData.clientDBA,
        assessedWebsiteLink: formData.clientWebsiteLink,
        pocName: formData.clientPocName,
        pocPhoneNumber: formData.clientContactNumber,
        pocEmail: formData.clientEmailAddress,
      });
    } else if (formData.client) {
      const fetchEntities = async () => {
        try {
          const axiosInstance = axios.create({
            baseURL: "http://localhost:8000",
          });
          const entities = await getAssessedEntities(
            axiosInstance
          );
          setAssessedEntities(entities);
        } catch (error) {
          console.error("Error fetching assessed entities:", error);
        }
      };
      fetchEntities();
    }
  }, [formData.isSameEntity, formData.client]);

  const handleEntitySelect = (
    value: string | AssessedEntity | null
  ) => {
    if (value && typeof value !== "string") {
      setSelectedEntity(value);
      setManualEntryMode(false); // Disable manual entry if an entity is selected
      handleChange("auditEntity", {
        assessedEntityname: value.assessedEntityname,
        assessedDba: value.assessedDba,
        assessedWebsiteLink: value.assessedWebsiteLink,
        pocName: value.pocName,
        pocPhoneNumber: value.pocPhoneNumber,
        pocEmail: value.pocEmail,
      });
    } else {
      setSelectedEntity(null);
      setManualEntryMode(true); // Enable manual entry if no entity is selected
      handleChange("auditEntity", {
        assessedEntityname: "",
        assessedDba: "",
        assessedWebsiteLink: "",
        pocName: "",
        pocPhoneNumber: "",
        pocEmail: "",
      });
    }
  };

  return (
    <div className={styles.AEdetails}>
      <div className={styles.radio}>
        <FormControlLabel
          control={
            <Radio
              checked={formData.isSameEntity}
              onChange={() => handleChange("isSameEntity", true)}
            />
          }
          label="Yes"
        />
        <FormControlLabel
          control={
            <Radio
              checked={!formData.isSameEntity}
              onChange={() => handleChange("isSameEntity", false)}
            />
          }
          label="No, this audit is for another entity"
        />
      </div>

      {!formData.isSameEntity && (
        <div className={styles.details}>
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">Assessed entity name</Typography>
              <Autocomplete
                options={assessedEntities}
                getOptionLabel={(option) =>
                  typeof option === "string" ? option : option.assessedEntityname
                }
                onChange={(_event, value) =>
                  handleEntitySelect(value)
                }
                inputValue={inputValue}
                onInputChange={(_event, newInputValue, reason) => {
                  setInputValue(newInputValue);
                  // When user types manually and doesn't select from list
    if (reason === "input") {
      setSelectedEntity(null);
  setManualEntryMode(true);
  handleChange("auditEntity", {
    assessedEntityname: newInputValue,
    assessedDba: "",
    assessedWebsiteLink: "",
    pocName: "",
    pocPhoneNumber: "",
    pocEmail: "",
  });
    }
                }}
                freeSolo
                noOptionsText="No entity found. You can enter details manually."
                renderInput={(params) => (
                  <TextField
                    {...params}
                    placeholder="Start typing..."
                    className={styles.clientTextInput}
                  />
                )}
              />
            </div>
            <div>
              <Typography variant="body2">Doing business as (DBA)</Typography>
              <TextInput
                className={styles.clientTextInput}
                value={formData.auditEntity?.assessedDba ?? ""}
                onChange={(e) =>
                  updateAuditEntity("assessedDba", e.target.value)
                }
                disabled={!!selectedEntity && !manualEntryMode}

              />
            </div>
            <div>
              <Typography variant="body2">Website link</Typography>
              <TextInput
                className={styles.clientTextInput}
                value={formData.auditEntity?.assessedWebsiteLink ?? ""}
                onChange={(e) =>
                  updateAuditEntity("assessedWebsiteLink", e.target.value)
                }
                disabled={!!selectedEntity && !manualEntryMode}

              />
            </div>
          </div>
          <div className={styles.formRow}>
            <div>
              <Typography variant="body2">POC name</Typography>
              <TextInput
                className={styles.clientTextInput}
                value={formData.auditEntity?.pocName ?? ""}
                onChange={(e) => updateAuditEntity("pocName", e.target.value)}
                disabled={!!selectedEntity && !manualEntryMode}

              />
            </div>
            <div>
              <Typography variant="body2">Contact number</Typography>
              <TextInput
                className={styles.clientTextInput}
                type="number"
                value={formData.auditEntity?.pocPhoneNumber?.toString() ?? ""}
                onChange={(e) =>
                  updateAuditEntity(
                    "pocPhoneNumber",
                    e.target.value ? String(e.target.value) : undefined
                  )
                }
                disabled={!!selectedEntity && !manualEntryMode}

              />
            </div>
            <div>
              <Typography variant="body2">Email address</Typography>
              <TextInput
                required
                className={styles.clientTextInput}
                value={formData.auditEntity?.pocEmail ?? ""}
                onChange={(e) => updateAuditEntity("pocEmail", e.target.value)}
                disabled={!!selectedEntity && !manualEntryMode}

              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssessedEntityDetails;
