import React from "react";
import styles from "./EvidenceSelect.module.css";
import { EvidenceSelectProps, useEvidenceSelect } from "./useEvidenceSelect";

const EvidenceSelect: React.FC<EvidenceSelectProps> = ({
  placeholder = "",
  isMultiple = false,
  options = [],
  value = [],
  onChange,
  className = "",
  title,
}) => {
  const {
    isOpen,
    setIsOpen,
    searchTerm,
    setSearchTerm,
    dropdownRef,
    filteredOptions,
    currentValue,
    handleOptionClick,
    removeTag,
    getDisplayText,
  } = useEvidenceSelect({ options, value, isMultiple, onChange });

  return (
    <div
      className={`${styles.selectDropdownContainer} ${className}`}
      ref={dropdownRef}
    >
      <div
        className={`${styles.selectDropdownTrigger} ${
          isOpen ? styles.selectDropdownTriggerOpen : ""
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={styles.selectDropdownContent}>
          <span
            className={
              currentValue &&
              (Array.isArray(currentValue) ? currentValue.length > 0 : true)
                ? styles.selectDropdownText
                : styles.selectDropdownPlaceholder
            }
          >
            {title} {getDisplayText() && ":"} {getDisplayText() || placeholder}
          </span>
        </div>

        <div
          className={`${styles.selectDropdownArrow} ${
            isOpen ? styles.selectDropdownArrowRotated : ""
          }`}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path
              fillRule="evenodd"
              d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z"
              clipRule="evenodd"
            />
          </svg>
        </div>
      </div>

      {isMultiple && Array.isArray(value) && value.length > 0 && (
        <div className={styles.selectDropdownSelectedContainer}>
          <div className={styles.selectDropdownSelectedItems}>
            {value.map((val) => {
              const option = options.find((opt) => opt.value === val);
              return (
                <span key={val} className={styles.selectDropdownTag}>
                  <span className={styles.selectDropdownTagText}>
                    {option ? option.label : val}
                  </span>

                  <button
                    type="button"
                    className={styles.selectDropdownTagRemove}
                    onClick={(e) => removeTag(val, e)}
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="currentColor"
                    >
                      <path d="M4.293 4.293a1 1 011.414 0L7 5.586l1.293-1.293a1 1 111.414 1.414L8.414 7l1.293 1.293a1 1 01-1.414 1.414L7 8.414l-1.293 1.293a1 1 01-1.414-1.414L5.586 7 4.293 5.707a1 1 010-1.414z" />
                    </svg>
                  </button>
                </span>
              );
            })}
          </div>
        </div>
      )}

      {isOpen && (
        <div className={styles.selectDropdownMenu}>
          {options.length > 5 && (
            <div className={styles.selectDropdownSearchContainer}>
              <input
                type="text"
                placeholder="Search options..."
                className={styles.selectDropdownSearch}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}

          <div className={styles.selectDropdownOptions}>
            {filteredOptions.length === 0 ? (
              <div className={styles.selectDropdownNoOptions}>
                No options found
              </div>
            ) : (
              filteredOptions.map((option) => {
                const isSelected = isMultiple
                  ? (value as string[]).includes(option.value)
                  : value === option.value;

                return (
                  <div
                    key={option.value}
                    className={`${styles.selectDropdownOption} ${
                      isSelected ? styles.selectDropdownOptionSelected : ""
                    }`}
                    onClick={() => handleOptionClick(option.value)}
                  >
                    <span className={styles.selectDropdownOptionText}>
                      {option.label}
                    </span>
                    {isSelected && isMultiple && (
                      <div className={styles.selectDropdownOptionCheck}>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 16 16"
                          fill="currentColor"
                        >
                          <path
                            fillRule="evenodd"
                            d="M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default EvidenceSelect;
