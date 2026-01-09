import React, { useEffect, useState } from "react";
import styles from "../../ProjectManagement.module.css";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { assignedEntity, NewProject } from "../../../../redux/createNewProjectSlice";
import useAxios from "../../../../api/useAxios";
import { getUserByRole } from "../../../../api/user";
import { User } from "../../../../redux/userManagementSlice";
interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: (field: keyof NewProject, value: assignedEntity[]) => void;
}

interface DropdownOption {
  label: string;
  value: string;
  email: string;
}

const AuditTeamDetails: React.FC<ProjectDetailsProps> = ({
  formData,
  handleChange,
}) => {
  const axiosInstance = useAxios();
  const [QSA, setQSA] = useState<DropdownOption[]>([]);
  const [QA, setQA] = useState<DropdownOption[]>([]);
  useEffect(() => {
    const fetchQSA = async () => {
      try {
        const responseOfQSA = await getUserByRole(axiosInstance, "QSA");
        const responseofQA = await getUserByRole(axiosInstance, "QA");
        const responseAELeadership = await getUserByRole(axiosInstance, "AE Leadership");

        const QSAvalues = responseOfQSA.map((user: User) => ({
          label: `${user.name} (${user.email})`,
          value: user.id,
          email: user.email, 
        }));
        const QAvalues = responseofQA.map((user: User) => ({
          label: `${user.name} (${user.email})`,
          value: user.id,
          email: user.email, 
        }));


         const leadershipEmail = formData.auditEntity?.leadershipEmailId?.trim();
    if (leadershipEmail) {
      const matchedLeadership = responseAELeadership.find(
        (user: User) => user.email.trim().toLowerCase() === leadershipEmail.toLowerCase()
      );

      if (matchedLeadership) {
        const alreadyAssigned = formData.assignedTo?.some(
          (entity) => entity.role === "AE Leadership"
        );

        if (!alreadyAssigned) {
          const updatedAssignedEntities = [
            ...(formData.assignedTo || []),
            {
              id: matchedLeadership.id,
              role: "AE Leadership",
              name: matchedLeadership.name,
              email: leadershipEmail,
            },
          ];
          handleChange("assignedTo", updatedAssignedEntities);
        }
      }
    }
    console.log("Leadership assignment check completed.",responseOfQSA);

        setQSA(QSAvalues);
        setQA(QAvalues);
      } catch (error) {
        console.error("Error fetching QSA:", error);
      }
    };
    fetchQSA();
  }, []);

  const handleAssignChange = (role: string, selectedUserId: string, options: DropdownOption[]) => {
    const selectedUser = options.find((option) => option.value === selectedUserId);

    if (!selectedUser) return; // If somehow not found, don't proceed

    const updatedAssignedEntities = formData.assignedTo
      ? formData.assignedTo.filter((entity) => entity.role !== role)
      : [];

    updatedAssignedEntities.push({ id: selectedUserId, role, name: selectedUser.label.split(" (")[0] , email: selectedUser.email});
    handleChange("assignedTo", updatedAssignedEntities);
  };
  return (
   <div className={styles.teamDetails}>
  <div className={styles.dropdownField}>
    <label className={styles.dropdownLabel}>
      QSA (Quality security assessor)
    </label>
    <SelectDropdown
    className={styles.auditdropdown}
        placeholder="Select"
      options={QSA}
      value={
        formData.assignedTo?.find((entity) => entity.role === "QSA")?.id || ""
      }
      onChange={(event) => {
        handleAssignChange("QSA", event.target.value, QSA);
      }}
    />
  </div>

  <div className={styles.dropdownField}>
    <label className={styles.dropdownLabel}>QA</label>
    <SelectDropdown
    className={styles.auditdropdown}
    placeholder="Select"
      options={QA}
      value={
        formData.assignedTo?.find((entity) => entity.role === "QA")?.id || ""
      }
      onChange={(event) => {
        handleAssignChange("QA", event.target.value, QA);
      }}
    />
  </div>
</div>

  );
};

export default AuditTeamDetails;
