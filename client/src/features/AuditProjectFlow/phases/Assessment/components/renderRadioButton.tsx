import { useState } from "react";
import { Typography, Box, FormControl, Select, MenuItem } from "@mui/material";
import styles from "../../../styles/PV360.module.css";
import style from "./AssessmentComponents.module.css";
import { SelectChangeEvent } from "@mui/material";
import { useSelector } from "react-redux";
import { selectedDeviceKey, selectSelectedControl } from "../../../../../redux/assessmentSlice";
import useExpandPanel from "../useExpandPanel";
import { saveDeviceRefFinding } from "../../../../../api/rocData";
import useAxios from "../../../../../api/useAxios";

const STATUS_COLORS: Record<string, string> = {
  "In Place": "#2E7D32",
  "Not in Place": "#D32F2F",
  "Not tested": "#F57C00",
  "Not Applicable": "#424242",
};

export const RadioButtons = ({ disabled = false }) => {
  const axios = useAxios()
  const options = ["In Place", "Not in Place", "Not tested", "Not Applicable"];
  const [selectedOption, setSelectedOption] = useState("");
  const deviceRefKey = useSelector(selectedDeviceKey);
  const selectedControl = useSelector(selectSelectedControl);
  const { handleButtonSelect } = useExpandPanel();
  const handleChange = async (event: SelectChangeEvent) => {
    
    const value = event?.target?.value;
    setSelectedOption(value);
    const data ={
      deviceRefFinding: value
    }
    await saveDeviceRefFinding(axios,deviceRefKey.split("_")[1],selectedControl?.title || "",data)
    if(deviceRefKey != "" && value == "Not in Place")
    {
      handleButtonSelect("Identified gaps")
    }
  };

  const renderOption = (option: string) => (
    <Box display="flex" alignItems="center" gap={1}>
      <Box
        sx={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          backgroundColor: STATUS_COLORS[option],
        }}
      />
      <Typography>{option}</Typography>
    </Box>
  );

  return (
    <Box className={style.radioButtonsContainer}>
      <FormControl variant="outlined" sx={{ minWidth: 160 }}>
        <Select
          displayEmpty
          value={selectedOption}
          onChange={handleChange}
          className={styles.customSelect}
          disabled={disabled}
          renderValue={(selected) =>
            selected ? renderOption(selected) : <Typography color="textSecondary">Device ref.finding</Typography>
          }
        >
          <MenuItem disabled value="">
            <Typography color="textSecondary">Device ref.finding</Typography>
          </MenuItem>
          {options.map((option) => (
            <MenuItem key={option} value={option}>
              {renderOption(option)}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
};
