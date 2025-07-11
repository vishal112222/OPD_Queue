import { useState } from 'react';
import { SelectChangeEvent } from "@mui/material";

interface HoverData {
  color: string | undefined;
  percentage: number;
  x: number;
  y: number;
}

const useGapAndRemediationView = () => {
  const [hoverData, setHoverData] = useState<HoverData | null>(null);
 const [activeFilter, setActiveFilter] = useState<{
  type: "tab" | "device" | null;
  value: string;
}>({ type: "tab", value: "Requirement" });

 const handleTabClick = (tabName: string) => {
  setActiveFilter({ type: "tab", value: tabName });
};

const handleDeviceChange = (event: SelectChangeEvent<string>) => {
  setActiveFilter({ type: "device", value: event.target.value });
};

  const handleMouseLeave = () => {
    setHoverData(null);
  };

  const handleMouseEnter = (
    percentage: number,
    color: string,
    event: React.MouseEvent<SVGCircleElement, MouseEvent>
  ) => {
    const { clientX, clientY } = event;
    setHoverData({ percentage, x: clientX, y: clientY, color });
  };

  return {handleDeviceChange,activeFilter, hoverData, handleMouseLeave, handleMouseEnter, handleTabClick };
};

export default useGapAndRemediationView;
