import React, { useEffect, useState, useCallback } from "react";
import EnhancedTable from "../../../common/ui/EnhancedTable";
import SearchBar from "../../../common/ui/SearchBar";
import usePVHeader from "../hooks/useAuditProjectHeader";
import AddNewAEInternalAssesssors from "./AddNewAEInternalAssesssors";
import { getAEProjects } from "../../../api/project";
import useAxios from "../../../api/useAxios";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { aeInternalAssessor } from "../../../redux/projectManagementSlice";
import styles from "../styles/AEInternalAssessorsList.module.css";

const AEInternalAssessorsList = () => {
  const {
    project,
    showAEInternalAssesssorsModal,
    closeAEInternalAssesssorsModal,
  } = usePVHeader();

  const [aeInternal, setAEInternal] = useState<aeInternalAssessor[]>([]);
  const [searchValue, setSearchValue] = useState("");
  const [filteredAEInternal, setFilteredAEInternal] = useState<
    aeInternalAssessor[]
  >([]);
  const axiosInstance = useAxios();

  const columns = [
    { key: "name", header: "Full Name" },
    { key: "email", header: "Email" },
    { key: "role", header: "Role" },
    { key: "department", header: "Department" },
    { key: "assignedDevice", header: "Assigned Device Category" },
  ];

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      const filtered = aeInternal.filter((item) =>
        item?.name?.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredAEInternal(filtered);
    }, 50),
    [aeInternal]
  );

  useEffect(() => {
    const fetchAE = async () => {
      const response = await getAEProjects(
        axiosInstance,
        project?._id || ""
      );
      setAEInternal(response);
      setFilteredAEInternal(response);
    };
    fetchAE();
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchValue(value);
    debouncedSearch(value);
  };

  return (
    <React.Fragment>
      <div className={styles.wrapper}>
        <div className={styles.searchRow}>
          <div className={styles.searchBox}>
            <SearchBar
              placeholder="Search..."
              value={searchValue}
              onChange={handleSearchChange}
            />
          </div>
        </div>

        <EnhancedTable
          columns={columns}
          data={filteredAEInternal || []}
          showCheckbox={false}
          idField="projectId"
        />

        {showAEInternalAssesssorsModal && (
          <AddNewAEInternalAssesssors
            open={showAEInternalAssesssorsModal}
            onClose={closeAEInternalAssesssorsModal}
          />
        )}
      </div>
    </React.Fragment>
  );
};

export default AEInternalAssessorsList;
