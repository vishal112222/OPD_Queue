import React, { useState } from 'react'
import {
    Dialog,
    DialogActions,
    DialogContent,
    TextField,
    Typography,
    IconButton,
} from "@mui/material";
import SelectDropdown from "../../common/ui/SelectDropdown";
import CloseIcon from "@mui/icons-material/Close";
import PrimaryButton from "../../common/ui/PrimaryButton";
import styles from './AddNewProject.module.css'

const AddNewProject= ({ handleClose }: { handleClose: () => void }) => {
    const [open, setOpen] = useState(true);

    // function setCategory(arg0: any): void {
    //     throw new Error("Function not implemented.");
    // }

    function handleNewClient(): void {
        throw new Error("Function not implemented.");
    }
    return (
        <div className={styles.mainContainer}>
            <Dialog
                open={open}
                onClose={() => handleClose()}
                fullWidth
                maxWidth="md"
                sx={{
                    "& .MuiDialog-paper": {
                        borderRadius: "20px",
                    },
                }}
            >
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{ position: "absolute", right: 8, top: 8 }}
                >
                    <CloseIcon />
                </IconButton>
                <DialogContent dividers sx={{ padding: 5 }}>
                    <Typography variant="subtitle1" gutterBottom>
                        1. User Name <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Name Here..."
                        margin="dense"
                        sx={{ borderRadius: "8px" }}
                    />

                    <Typography sx={{ marginTop: 2, mb: 2 }}>
                        2. Select categories from each{" "}
                        <span style={{ color: "red" }}>*</span>
                    </Typography>
                    <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px" }}>
                        <SelectDropdown
                            // label="Phase"
                            options={["Option 1", "Option 2", "Option 3"]}
                            title="Industry"
                            value={""}
                            onChange={function (event: any): void {
                                throw new Error("Function not implemented.");
                            }}
                            sx={{ borderRadius: "8px" }}
                        />
                        <SelectDropdown
                            // label="Phase"
                            options={["Option 1", "Option 2", "Option 3"]}
                            title="Industry"
                            value={""}
                            onChange={function (event: any): void {
                                throw new Error("Function not implemented.");
                            }}
                            sx={{ borderRadius: "8px" }}
                        />
                        <SelectDropdown
                            // label="Phase"
                            options={["Option 1", "Option 2", "Option 3"]}
                            title="Industry"
                            value={""}
                            onChange={function (event: any): void {
                                throw new Error("Function not implemented.");
                            }}
                            sx={{ borderRadius: "8px" }}
                        />
                        <SelectDropdown
                            // label="Phase"
                            options={["Option 1", "Option 2", "Option 3"]}
                            title="Industry"
                            value={""}
                            onChange={function (event: any): void {
                                throw new Error("Function not implemented.");
                            }}
                            sx={{ borderRadius: "8px" }}
                        />
                        <SelectDropdown
                            // label="Phase"
                            options={["Option 1", "Option 2", "Option 3"]}
                            title="Industry"
                            value={""}
                            onChange={function (event: any): void {
                                throw new Error("Function not implemented.");
                            }}
                            sx={{ borderRadius: "8px" }}
                        />

                    </div>

                    <Typography variant="subtitle1" gutterBottom sx={{ marginTop: 2 }}>
                        3. More about User?
                    </Typography>
                    <TextField
                        fullWidth
                        placeholder="Write Description Here..."
                        multiline
                        rows={3}
                        margin="dense"
                        sx={{ borderRadius: "8px", mb: 2 }}
                    />
                    <PrimaryButton
                        className={styles.modalCreateQstnrbutton}
                        onClick={handleNewClient}
                    >
                        Create
                    </PrimaryButton>
                </DialogContent>
            </Dialog>
        </div>
    )
}

export default AddNewProject
