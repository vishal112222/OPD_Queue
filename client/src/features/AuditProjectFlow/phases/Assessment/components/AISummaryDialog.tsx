import React from "react";
import { Dialog, DialogContent, IconButton, CircularProgress, Typography, Box } from "@mui/material";
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from "react-redux";
import { closeAISummaryDialog, selectAISummaryDialogOpen, selectAISummary, selectAISummaryLoading, selectAISummaryError } from "../../../../../redux/assessmentSlice";
import styles from "./AISummaryDialog.module.css";

const formatContent = (content: unknown) => {
  if (!content) return "<p>No summary available.</p>";
  const safeContent = String(content);
  
  // Split content into lines for processing
  const lines = safeContent.split('\n').map(line => line.trim()).filter(line => line);
  let formattedContent = '';
  let inList = false;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    
    // Check if line ends with colon (section headers)
    if (line.endsWith(':')) {
      // Close any open list
      if (inList) {
        formattedContent += '</ul>';
        inList = false;
      }
      // Format as bold header
      const headerText = line.replace(/\*\*(.*?)\*\*/g, '$1'); // Remove any existing bold markdown
      formattedContent += `<p style="margin:8px 0 4px 0;font-weight:bold">${headerText}</p>`;
    }
    // Check if line starts with dash (bullet point)
    else if (line.startsWith('- ')) {
      if (!inList) {
        formattedContent += '<ul style="margin:4px 0 8px 0;padding-left:20px;list-style-type:disc">';
        inList = true;
      }
      const listItem = line.substring(2); // Remove "- " prefix
      formattedContent += `<li style="margin:2px 0;padding:0">${listItem}</li>`;
    }
    // Regular text
    else {
      // Close any open list
      if (inList) {
        formattedContent += '</ul>';
        inList = false;
      }
      // Handle bold text in regular lines
      const boldFormatted = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
      formattedContent += `<p style="margin:4px 0">${boldFormatted}</p>`;
    }
  }
  
  // Close any remaining open list
  if (inList) {
    formattedContent += '</ul>';
  }
  
  return formattedContent;
};

const AISummaryDialog: React.FC = () => {
  const dispatch = useDispatch();
  const open = useSelector(selectAISummaryDialogOpen);
  const summary = useSelector(selectAISummary);
  const loading = useSelector(selectAISummaryLoading);
  const error = useSelector(selectAISummaryError);

  return (
    <Dialog
      open={!!open}
      onClose={() => dispatch(closeAISummaryDialog())}
      maxWidth="md" // Changed from "sm" to "md" for better width
      fullWidth
      PaperProps={{
        className:styles.paper
        }
      }
    >
      {/* Header with title and close button */}
      <Box className={styles.headerBox} >
        <Typography variant="h3"className={styles.title}>
          AI Response
        </Typography>
        <IconButton
          size="small"
          onClick={() => dispatch(closeAISummaryDialog())}
          className={styles.closeBtn}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>
      
      {/* Scrollable content area */}
      <DialogContent className={styles.dialogContent}>
        {loading ? (
          <Box className={styles.loadingBox}>
            <CircularProgress size={24} />
            <Typography variant="body2" sx={{ mt: 1 }}>
              Generating summary...
            </Typography>
          </Box>
        ) : error ? (
          <Box className={styles.errorBox}>
            <Typography color="error">{error}</Typography>
          </Box>
        ) : (
          <Box
            className={styles.scrollArea}
          >
            <div 
               className={styles.contentWrapper}
              dangerouslySetInnerHTML={{ __html: formatContent(summary) }}
            />
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default AISummaryDialog;