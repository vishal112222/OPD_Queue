import { useEffect, useRef, useState } from "react";
import styles from "../styles/SortDropdown.module.css";
import { ChevronUp, ChevronDown } from "lucide-react";

interface SortDropdownProps {
  onChange: (value: string) => void;
}

export default function SortDropdown({ onChange }: SortDropdownProps) {
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<string>("");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const handleSelect = (value: string) => {
    setSelected(value);
    onChange(value);
    setOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  return (
    <div ref={wrapperRef} className={styles.sortWrapper}>
      {/* Button */}
      <div className={styles.sortButton} onClick={() => setOpen(!open)}>
        <span>Sort</span>

        {/* BOTH ARROWS ALWAYS SHOWN */}
        <div className={styles.iconGroup}>
          <ChevronUp size={14} />
          <ChevronDown size={14} />
        </div>
      </div>

      {/* Dropdown */}
      {open && (
        <div className={styles.sortMenu}>
          <div
            className={styles.menuItem}
            onClick={() => handleSelect("name_asc")}
          >
            <span
              className={`${styles.radio} ${
                selected === "name_asc" ? styles.radioActive : ""
              }`}
            />
            A → Z
          </div>

          <div
            className={styles.menuItem}
            onClick={() => handleSelect("name_desc")}
          >
            <span
              className={`${styles.radio} ${
                selected === "name_desc" ? styles.radioActive : ""
              }`}
            />
            Z → A
          </div>

          <div
            className={styles.menuItem}
            onClick={() => handleSelect("oldest")}
          >
            <span
              className={`${styles.radio} ${
                selected === "oldest" ? styles.radioActive : ""
              }`}
            />
            ↑ Oldest First
          </div>

          <div
            className={styles.menuItem}
            onClick={() => handleSelect("newest")}
          >
            <span
              className={`${styles.radio} ${
                selected === "newest" ? styles.radioActive : ""
              }`}
            />
            ↓ Newest First
          </div>
        </div>
      )}
    </div>
  );
}
