import { useEffect, useState } from "react";
import { Dialog, Typography } from "@mui/material";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import styles from "./AddNewAEIACard.module.css";
import { useDispatch } from "react-redux";

import { RootState, useAppSelector } from "../../../redux/store";
import { updateProject } from "../../../api/project";
import useAxios from "../../../api/useAxios";
import usePVHeader from "../hooks/useProjectHeader";
import { updateSelectedProjectAssessors } from "../../../redux/projectViewSlice";
import { validateEmail } from "../../userManagement/utils/validateEmail";
import { Save, Users, X } from "lucide-react";
import CommonTextField from "../../../common/ui/CommonTextField";
import SelectDropdown from "../../../common/ui/SelectDropdown";

interface AddNewAEIACardProps {
  open: boolean;
  onClose: () => void;
}

const AddNewAEIACard = ({ open, onClose }: AddNewAEIACardProps) => {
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

  const [emailError, setEmailError] = useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = useState("");

  const handleAddStakeholder = async () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !role.trim() ||
      !department.trim()
      // || !mobileNumber.trim()
    ) {
      showSnackbarMessage("All fields are required.", "error");
      return;
    }
    if (emailError || !validateEmail(email)) {
      setEmailError(true);
      setEmailErrorMessage("Please enter a valid business email address.");
      return;
    }

    const newAssessor = {
      name: fullName,
      email,
      role,
      department,
    };

    try {
      console.log("==============", project);
      console.log("==============", newAssessor);
      const response = await updateProject(axiosInstance, project?._id || "", {
        aeInternalAssessors: [newAssessor],
        __v: 0,
      });

      if (response.data.message) {
        dispatch(updateSelectedProjectAssessors([newAssessor]));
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
    if (open) {
      setFullName("");
      setEmail("");
      setRole("");
      setDepartment("");
    }
  }, [open]);

  const isFormValid =
    fullName.trim() !== "" &&
    email.trim() !== "" &&
    role.trim() !== "" &&
    department.trim() !== "" &&
    !emailError;

  const departmentOptions = [
    "Human Resources",
    "Finance",
    "Operations",
    "IT",
    "Quality Assurance",
    "Procurement",
    "Compliance",
    "Security",
    "Production",
    "Customer Service",
  ];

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
                <Typography variant="h3">Add new internal assessor</Typography>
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
                />
              </div>

              <div className={styles.formField}>
                <Typography variant="h4" sx={{ marginBottom: 1 }}>
                  Email address<span className={styles.star}>*</span>
                </Typography>
                <CommonTextField
                  value={email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setEmail(val);

                    if (!validateEmail(val)) {
                      setEmailError(true);
                      setEmailErrorMessage(
                        "Please enter a valid business email address."
                      );
                    } else {
                      setEmailError(false);
                      setEmailErrorMessage("");
                    }
                  }}
                  placeholder="Enter email address"
                  error={!!email && !validateEmail(email)}
                />
                {emailError && (
                  <Typography
                    variant="body2"
                    sx={{ color: "red", marginTop: "4px" }}
                  >
                    {emailErrorMessage}
                  </Typography>
                )}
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
                <SelectDropdown
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  options={departmentOptions}
                  placeholder="Select department"
                  isMultiple={false}
                  className={styles.selectdropdown}
                />
              </div>
            </div>

            <div className={styles.buttonContainer}>
              <PrimaryButton
                className={styles.addButton}
                children={"Save & Notify Assessor"}
                onClick={handleAddStakeholder}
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

export default AddNewAEIACard;
