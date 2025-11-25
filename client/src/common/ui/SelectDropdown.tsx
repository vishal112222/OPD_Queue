import React, { ReactNode } from "react";
import { Select, MenuItem, SelectProps, styled, Box } from "@mui/material";

// Custom styled Select component
const CustomSelect = styled(Select, {
  shouldForwardProp: (prop) => prop !== 'hasValue',
})<{ hasValue?: boolean }>(({ hasValue }) => ({
  backgroundColor: "white",
  borderRadius: "25px",
  "& .MuiOutlinedInput-notchedOutline": {
    borderColor: hasValue ? "#DB1F42" : "#EBEBEB",
    borderRadius: "25px",
  },
  "&:hover .MuiOutlinedInput-notchedOutline": {
    borderColor: "#EBEBEB",
  },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
    borderColor: "#DB1F42",
    borderWidth: "1px",
  },
  "& .MuiSelect-select": {
    padding: "8px 16px",
    fontSize: "14px",
    paddingRight: "24px",
    fontWeight: 500,
    display: "block",
    overflow: "visible",
    wordBreak: "break-word",
    minHeight: "auto",
    color: hasValue ? "#DB1F42" : "#000",
  },
  "& .MuiSelect-icon": {
    right: "12px",
    color: "#666",
  },
}));

// Custom styled MenuItem component
const CustomMenuItem = styled(MenuItem)({
  fontSize: "14px",
  padding: "10px 16px",
  "&:not(:last-child)": {
    borderBottom: "1px solid #EBEBEB",
  },
  "&:hover": {
    backgroundColor: "#f5f5f5",
  },
  "&.Mui-selected": {
    backgroundColor: "#fff",
    "&:hover": {
      backgroundColor: "#f5f5f5",
    },
  },
});

interface SelectDropdownProps extends Omit<SelectProps, "onChange"> {
  isMultiple?: boolean;
  value: string | string[] | undefined;
  onChange: (event: any) => void;
  options: string[] | { label: string; value: string }[];
  title?: string;
  placeholder?: string;
}

const SelectDropdown: React.FC<SelectDropdownProps> = ({
  isMultiple,
  className,
  value,
  onChange,
  options,
  title,
  placeholder,
  ...props
}) => {
  const handleChange = (event: any) => {
    const {
      target: { value },
    } = event;
    if (isMultiple) {
      onChange({
        target: { value: typeof value === "string" ? value.split(",") : value },
      });
    } else {
      onChange({
        target: { value },
      });
    }
  };

  const renderValue = (selected: unknown): ReactNode => {
    const isEmpty = isMultiple
      ? !selected || (Array.isArray(selected) && selected.length === 0)
      : !selected;

    if (isEmpty && placeholder) {
      return (
        <span style={{ fontWeight: "normal", opacity: 0.7 }}>
          {placeholder}
        </span>
      );
    }

    if (isEmpty && title) {
      return <>{title}</>;
    }

    if (isEmpty) {
      return <></>;
    }

    const values =
      isMultiple && Array.isArray(selected) ? selected : [selected];

    const getLabel = (val: unknown): string => {
      const match = options.find((opt) =>
        typeof opt === "string" ? opt === val : opt.value === val
      );
      return typeof match === "string" ? match : match?.label ?? "";
    };

    if (title) {
      return (
        <>
          {title}
          <span style={{ margin: "0 4px" }}>: </span>
          <span style={{ fontWeight: "normal" }}>
            {values.map(getLabel).join(", ")}
          </span>
        </>
      );
    }

    return (
      <span style={{ fontWeight: "normal" }}>
        {values.map(getLabel).join(", ")}
      </span>
    );
  };

  // Calculate hasValue with proper type safety
  const hasValue = isMultiple 
    ? Array.isArray(value) && value.length > 0 
    : Boolean(value);

  return (
    <CustomSelect
      hasValue={hasValue}
      multiple={isMultiple}
      className={className}
      value={value || (isMultiple ? [] : "")}
      onChange={handleChange}
      displayEmpty
      renderValue={renderValue}
      {...props}
    >
      {options.map((option) => {
        const optValue = typeof option === "string" ? option : option.value;
        const optLabel = typeof option === "string" ? option : option.label;
        return (
          <CustomMenuItem key={optValue} value={optValue}>
            <Box
              sx={{
                width: 14,
                height: 14,
                borderRadius: "50%",
                marginRight: 2,
                backgroundColor:
                  value === optValue ||
                  (Array.isArray(value) && value.includes(optValue))
                    ? "#DB1F42"
                    : "#D5D7DA",
              }}
            />
            {optLabel}
          </CustomMenuItem>
        );
      })}
    </CustomSelect>
  );
};



export default SelectDropdown;