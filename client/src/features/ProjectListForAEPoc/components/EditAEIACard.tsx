import { useEffect, useState } from "react";
import { Dialog, Typography } from "@mui/material";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "./AddNewAEIACard.module.css";
import { useDispatch } from "react-redux";
import { RootState, useAppSelector } from "../../../redux/store";
import { updateProject } from "../../../api/project";
import useAxios from "../../../api/useAxios";
import usePVHeader from "../hooks/useProjectHeader";
import { updateOneProjectAssessor } from "../../../redux/projectViewSlice";
import { validateEmail } from "../../userManagement/utils/validateEmail";
import { Save, Users, X } from "lucide-react";
import CommonTextField from "../../../common/ui/CommonTextField";
import { aeInternalAssessor } from "../../../redux/projectManagementSlice";

interface EditAEIACardProps {
  open: boolean;
  onClose: () => void;
  assessor: aeInternalAssessor | null;
}

const EditAEIACard = ({ open, onClose, assessor }: EditAEIACardProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [department, setDepartment] = useState("");
  const project = useAppSelector(
    (state: RootState) => state.projectView.selectedProject
  );
  const axiosInstance = useAxios();
  const dispatch = useDispatch();
  const { showSnackbarMessage } = usePVHeader();

  const handleEditStakeholder = async () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !role.trim() ||
      !department.trim()
    ) {
      showSnackbarMessage("All fields are required.", "error");
      return;
    }
    if (!validateEmail(email)) {
      showSnackbarMessage("Please enter a valid email address.", "error");
      return;
    }

    const updatedAssessor = {
      ...assessor,
      name: fullName,
      email,
      role,
      department,
    };
    if (!assessor) return null;

    const updatedList =
      project?.aeInternalAssessors?.map((item) =>
        item.email === assessor.email ? updatedAssessor : item
      ) || [];

    try {
      const response = await updateProject(axiosInstance, project?._id || "", {
        aeInternalAssessors: updatedList,
        __v: 0,
      });

      if (response.data.message) {
        dispatch(
          updateOneProjectAssessor({
            email: assessor.email,
            updated: updatedAssessor,
          })
        );
        onClose();
        showSnackbarMessage(
          response.data.message || "Stakeholder added successfully",
          "info"
        );
      }
    } catch (error) {
      showSnackbarMessage("Failed to add stakeholder", "error");
      return error;
    }
  };

  useEffect(() => {
    if (open && assessor) {
      setFullName(assessor.name || "");
      setEmail(assessor.email || "");
      setRole(assessor.role || "");
      setDepartment(assessor.department || "");
    }
  }, [open, assessor]);

  const isFormValid =
    fullName.trim() !== "" &&
    email.trim() !== "" &&
    role.trim() !== "" &&
    department.trim() !== "";

  return (
    <div>
      <Dialog
        open={open}
        onClose={onClose}
        fullWidth
        maxWidth="md"
        sx={{ "& .MuiDialog-paper": { borderRadius: "8px" } }}
      >
        <div className={styles.header}>
          <div className={styles.headerContainer}>
            <div className={styles.headerBar}>
              <div className={styles.userIcon}>
                <Users />
              </div>
              <div>
                <Typography variant="h3">Edit internal assessor</Typography>
                <Typography>
                  Add a stakeholder who will conduct assessment activities for
                  this audit.
                </Typography>
              </div>
            </div>
            <div className={styles.button}>
              <X size={20} onClick={onClose} />
            </div>
          </div>
        </div>
        <div className={styles.card}>
          <div className={styles.cardItem}>
            <Typography variant="h3">Assessor Information</Typography>
            <Typography>
              Please provide complete details for the internal assessor.
            </Typography>
            <div className={styles.formRow}>
              <div className={styles.formField}>
                <Typography variant="h4" sx={{ marginBottom: 1 }}>
                  Full name<span className={styles.star}>*</span>
                </Typography>
                <CommonTextField
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter full name"
                  disabled
                />
              </div>

              <div className={styles.formField}>
                <Typography variant="h4" sx={{ marginBottom: 1 }}>
                  Email address<span className={styles.star}>*</span>
                </Typography>
                <CommonTextField
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  error={!!email && !validateEmail(email)}
                  disabled
                />
              </div>
            </div>

            <div className={styles.formRow}>
              <div className={styles.formField}>
                <Typography variant="h4" sx={{ marginBottom: 1 }}>
                  Role/ Position<span className={styles.star}>*</span>
                </Typography>
                <CommonTextField
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder="Enter your current role"
                />
              </div>

              <div className={styles.formField}>
                <Typography variant="h4" sx={{ marginBottom: 1 }}>
                  Department<span className={styles.star}>*</span>
                </Typography>
                <CommonTextField
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  placeholder="Select Your department"
                />
              </div>
            </div>

            <div className={styles.buttonContainer}>
              <PrimaryButton
                className={styles.addButton}
                children={"Save & Notify Assessor"}
                onClick={handleEditStakeholder}
                type="submit"
                startIcon={<Save size={16} />}
                disabled={!isFormValid}
              />
            </div>
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default EditAEIACard;
