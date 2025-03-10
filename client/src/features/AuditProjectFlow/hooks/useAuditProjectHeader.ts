import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../redux/store";

const usePVHeader = () => {
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);

  const project =
    useSelector((state: RootState) => state.projectView.selectedProject) ||
    JSON.parse(localStorage.getItem("selectedProject") || "null");

  const toggleDetails = () => {
    setIsDetailsVisible(!isDetailsVisible);
  };

  return { project, isDetailsVisible, toggleDetails };
};

export default usePVHeader;
