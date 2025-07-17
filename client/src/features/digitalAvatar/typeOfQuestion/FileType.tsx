import { Card, CardContent, FormControl, Typography } from "@mui/material";
import { useState } from "react";
import useDigitalAvatar from "../useDigitalAvatar";
import styles from "../DigitalAvatar.module.css";
import { useDecDocuments } from "../../AuditProjectFlow/phases/Scoping/useDceDocuments";

const FileType = () => {
  const { currentQuestion } = useDigitalAvatar();
  const { onFileChange } = useDecDocuments();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);

  const onFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);

      // Show preview for image types
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
      } else {
        setPreviewUrl(null); // or show PDF/doc icon etc.
      }

      // Upload to server
      await onFileChange(event);

      // Reset input so same file can be re-selected later if needed
      event.target.value = "";
    }
  };

  return (
    <Card className={styles.qstnCard}>
      <CardContent className={styles.cardContent}>
        <Typography
          variant="h3"
          component="div"
          className={styles.questionText}
        >
          {currentQuestion?.text || "Loading..."}
        </Typography>

        <FormControl component="fieldset" className={styles.formControl}>
          <input type="file" onChange={onFileUpload} />

          {previewUrl && (
            <img
              src={previewUrl}
              alt="Preview"
              style={{ marginTop: 16, maxWidth: "100%", maxHeight: 200 }}
            />
          )}

          {!previewUrl && fileName && (
            <Typography variant="body2" sx={{ marginTop: 2 }}>
              {fileName}
            </Typography>
          )}
        </FormControl>
      </CardContent>
    </Card>
  );
};

export default FileType;
