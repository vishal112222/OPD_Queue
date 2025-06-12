/* eslint-disable @typescript-eslint/no-unused-vars */
import { useState } from "react";
import { Radio, RadioGroup, Typography, Box, RadioProps } from "@mui/material";
import { styled } from "@mui/material/styles";

interface Option {
  label: string;
  value: string;
  color: string;
}

interface CustomRadioGroupProps {
  options: Option[];
}

interface CustomRadioProps extends RadioProps {
  checkedcolor: string;
}

const StyledRadio = styled((props: CustomRadioProps) => {
  const { checkedcolor, ...rest } = props;
  return <Radio {...rest} />;
})<CustomRadioProps>(({ checkedcolor }) => ({
  padding: 4,
  "&.Mui-checked": {
    color: checkedcolor,
  },
}));

export const CustomRadioGroup = ({ options }: CustomRadioGroupProps) => {
  const [controlFinding, setControlFinding] = useState("");

  return (
    <RadioGroup
      row
      value={controlFinding}
      onChange={(e) => setControlFinding(e.target.value)}
      sx={{ gap: 2 }}
    >
      {options.map(({ label, value, color }) => (
        <Box
          key={value}
          display="flex"
          flexDirection="column"
          alignItems="flex-start"
        >
          <StyledRadio
            value={value}
            checkedcolor={color}
            size="small"
            checked={controlFinding === value}
            sx={{ p: 0, mb: 0.5 }}
          />
          <Typography
            sx={{
              color: "black",
              whiteSpace: "pre-line",
              fontSize: "0.75rem",
              textAlign: "left",
              lineHeight: 1.2,
            }}
          >
            {label}
          </Typography>
        </Box>
      ))}
    </RadioGroup>
  );
};
