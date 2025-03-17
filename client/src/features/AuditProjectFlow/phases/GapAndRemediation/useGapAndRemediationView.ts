import { useState } from 'react';

interface HoverData {
  color: string | undefined;
  percentage: number;
  x: number;
  y: number;
}

const useGapAndRemediationView = () => {
  const [hoverData, setHoverData] = useState<HoverData | null>(null);
  const [activeTab, setActiveTab] = useState("Requirement");
  const handleTabClick = (tabName: string) => {
    setActiveTab(tabName);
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

  return { hoverData, handleMouseLeave, handleMouseEnter, activeTab, handleTabClick };
};

export default useGapAndRemediationView;
