import { useEffect, useRef, useState } from "react";
import styles from "../styles/SortDropdown.module.css";
import { ChevronUp, ChevronDown } from "lucide-react";

interface SortDropdownProps {
  onChange: (value: string) => void;
  mode?: "full" | "nameOnly" | "dateOnly";
  className?: string;
}



export default function SortDropdown({
  onChange,
  mode = "full",
  className,
}: SortDropdownProps) {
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
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`${styles.sortWrapper} ${className || ""}`}
    >
      {/* Button */}
      <div className={styles.sortButton} onClick={() => setOpen(!open)}>
        <span>Sort</span>
        <div className={styles.iconGroup}>
          <ChevronUp size={14} />
          <ChevronDown size={14} />
        </div>
      </div>

      {open && (
        <div className={styles.sortMenu}>
          {/* NAME SORT */}
          {(mode === "full" || mode === "nameOnly") && (
            <>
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
            </>
          )}

          {/* DATE SORT */}
          {(mode === "full" || mode === "dateOnly") && (
            <>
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
            </>
          )}
        </div>
      )}
    </div>
  );
}


