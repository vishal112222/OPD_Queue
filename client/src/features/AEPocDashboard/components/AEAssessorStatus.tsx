import React, { useEffect, useMemo, useRef, useState } from "react";
import styles from "./AEAssessorsStatus.module.css";
import { ChevronsUpDown } from "lucide-react";
 
type AssessorStatus = keyof typeof STATUS_CONFIG;
 
interface Assessor {
  name: string;
  status: AssessorStatus;
  assessed: number;
  total: number;
}
 
type SortOrder = "asc" | "desc";
 
const STATUS_CONFIG = {
  occupied: {
    label: "Occupied",
    className: "occupied",
  },
  partial: {
    label: "Partially Available",
    className: "partial",
  },
  available: {
    label: "Fully Available",
    className: "available",
  },
};
 
const AEAssessorsStatus = ({ assessors }: { assessors: Assessor[] }) => {
  const [sortOrder, setSortOrder] = useState<SortOrder | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
 
  const sortedAssessors = useMemo(() => {
    if (!sortOrder) return assessors;
 
    return [...assessors].sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
 
      return sortOrder === "asc"
        ? nameA.localeCompare(nameB)
        : nameB.localeCompare(nameA);
    });
  }, [assessors, sortOrder]);
 
  const handleSortSelect = (order: SortOrder) => {
    setSortOrder(order);
    setIsOpen(false);
  };
 
  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
 
  return (
    <div className={styles.wrapper}>
      {/* Header */}
      <div className={styles.header}>
        <h2 className={styles.title}>AE Assessors Status</h2>
 
        <div className={styles.actions} ref={dropdownRef}>
          <button
            className={styles.sortBtn}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            Sort
            <ChevronsUpDown size={16} />
          </button>
          {isOpen && (
            <div className={styles.dropdown}>
              <button
                className={styles.dropdownItem}
                onClick={() => handleSortSelect("asc")}
              >
                Name (A–Z)
              </button>
              <button
                className={styles.dropdownItem}
                onClick={() => handleSortSelect("desc")}
              >
                Name (Z–A)
              </button>
            </div>
          )}
          <button className={styles.manageBtn}>Manage Assessors</button>
        </div>
      </div>
 
      {/* List */}
      <div className={styles.list}>
        {sortedAssessors.map((assessor, index) => {
          const statusCfg =
            STATUS_CONFIG[assessor.status as keyof typeof STATUS_CONFIG];
 
          return (
            <div key={index} className={styles.card}>
              <div className={styles.cardHeader}>
                <p className={styles.name}>{assessor.name}</p>
                <span
                  className={`${styles.badge} ${styles[statusCfg.className]}`}
                >
                  {statusCfg.label}
                </span>
              </div>
 
              <p className={styles.subText}>
                Assets Assessed: {assessor.assessed}/{assessor.total}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
 
export default AEAssessorsStatus;
 