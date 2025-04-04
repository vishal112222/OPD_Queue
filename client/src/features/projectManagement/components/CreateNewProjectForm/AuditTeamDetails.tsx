import React, { useEffect, useState } from "react";
import styles from "../../ProjectManagement.module.css";
import SelectDropdown from "../../../../common/ui/SelectDropdown";
import { NewProject } from "../../../../redux/createNewProjectSlice";
import useAxios from "../../../../api/useAxios";
import { getUserByRole } from "../../../../api/user";
import { User } from "../../../../redux/userManagementSlice";
interface ProjectDetailsProps {
  formData: NewProject;
  handleChange: (field: keyof NewProject, value: string) => void;
}

const AuditTeamDetails: React.FC<ProjectDetailsProps> = ({
  formData,
  handleChange,
}) => {
  const axiosInstance = useAxios();
  const [QSA, setQSA] = useState<string[]>([]);
  const [QA, setQA] = useState<string[]>([]);
  useEffect(() => {
    const fetchQSA = async () => {
      try {
        const responseOfQSA = await getUserByRole(axiosInstance, "QSA");
        const responseofQA = await getUserByRole(axiosInstance, "QA");

        const QSAvalues = responseOfQSA.map((user: User) => ({
          label: `${user.name} (${user.email})`,
          value: user.id,
        }));
        const QAvalues = responseofQA.map((user: User) => ({
          label: `${user.name} (${user.email})`,
          value: user.id,
        }));

        setQSA(QSAvalues);
        setQA(QAvalues);
      } catch (error) {
        console.error("Error fetching QSA:", error);
      }
    };
    fetchQSA();
  }, []);
  return (
    <div className={styles.teamDetails}>
      <SelectDropdown
        options={QSA}
        value={formData.QSA}
        title="QSA (Qualified Security Assessor)"
        onChange={(event) => {
          handleChange("QSA", event.target.value);
          console.log("This is the value of the event", event.target.value);
        }}
      />
      <SelectDropdown
        options={QA}
        value={formData.QA}
        title="QA"
        onChange={(event) => handleChange("QA", event.target.value)}
      />
    </div>
  );
};

export default AuditTeamDetails;
