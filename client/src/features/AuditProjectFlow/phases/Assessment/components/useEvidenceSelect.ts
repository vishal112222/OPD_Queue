import { useState, useEffect, useRef } from "react";

export interface Option {
  label: string;
  value: string;
}

interface UseEvidenceSelectParams {
  options: Option[];
  value: string[] | string;
  isMultiple: boolean;
  onChange: (e: { target: { value: string[] | string } }) => void;
}

export interface EvidenceSelectProps {
  placeholder?: string;
  isMultiple?: boolean;
  options?: Option[];
  value: string[] | string;
  onChange: (e: { target: { value: string[] | string } }) => void;
  className?: string;
  title?: string;
}

export const useEvidenceSelect = ({
  options,
  value,
  isMultiple,
  onChange,
}: UseEvidenceSelectParams) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentValue = isMultiple ? (value as string[]) : (value as string);

  const handleOptionClick = (optionValue: string) => {
    let newValue: string[] | string;

    if (isMultiple) {
      if ((value as string[]).includes(optionValue)) {
        newValue = (value as string[]).filter((v) => v !== optionValue);
      } else {
        newValue = [...(value as string[]), optionValue];
      }
    } else {
      newValue = optionValue;
      setIsOpen(false);
    }

    onChange({ target: { value: newValue } });
  };

  const removeTag = (
    tagValue: string,
    e: React.MouseEvent<HTMLButtonElement>
  ) => {
    e.stopPropagation();
    const newValue = (value as string[]).filter((v) => v !== tagValue);
    onChange({ target: { value: newValue } });
  };

  const getDisplayText = () => {
    const val = value;
    const hasValue = val && (Array.isArray(val) ? val.length > 0 : val !== "");

    if (!hasValue) return "";

    if (Array.isArray(val)) return val.join(", ");

    const found = options.find((opt) =>
      typeof opt === "string" ? opt === val : opt.value === val
    );

    return typeof found === "string" ? found : found?.label ?? "";
  };

  return {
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
  };
};
