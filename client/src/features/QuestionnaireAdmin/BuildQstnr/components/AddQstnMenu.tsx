import { Menu, MenuItem, Button } from "@mui/material";
import ShortTextIcon from "@mui/icons-material/ShortText";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import TextFieldsIcon from "@mui/icons-material/TextFields";
import AddIcon from "@mui/icons-material/Add";

import useBuildQstnr from "../useBuildQstnr";
const AddQstnMenu = () => {
  const { anchorEl, handleMenuOpen, handleMenuClose, addMenuValue } =
    useBuildQstnr();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <Button
        sx={{
          borderRadius: "20px",
          bgcolor: "#DB1F42",
          fontSize: "14px",
          width: "200px",
        }}
        variant="contained"
        startIcon={<AddIcon />}
        onClick={handleMenuOpen}
      >
        Add Question
      </Button>

      <Menu
        sx={{ mt: 1 }}
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => addMenuValue("multiple_choice")}>
          <CheckBoxIcon sx={{ mr: 1, color: "lightgray" }} />
          Multiple Choice
        </MenuItem>
        <MenuItem onClick={() => addMenuValue("short_text")}>
          <ShortTextIcon sx={{ mr: 1, color: "lightgray" }} />
          Short Text
        </MenuItem>
        <MenuItem onClick={() => addMenuValue("long_text")}>
          <TextFieldsIcon sx={{ mr: 1, color: "lightgray" }} />
          Long Text
        </MenuItem>
        <MenuItem onClick={() => addMenuValue("single_choice")}>
          <RadioButtonCheckedIcon sx={{ mr: 1, color: "lightgray" }} />
          Single Choice
        </MenuItem>
        <MenuItem onClick={() => addMenuValue("file_type")}>
          <AttachFileIcon sx={{ mr: 1, color: "lightgray" }} />
          File Upload
        </MenuItem>
      </Menu>
    </div>
  );
};

export default AddQstnMenu;
