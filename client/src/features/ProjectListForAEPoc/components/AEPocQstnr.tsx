import style from "./AEPocQstnr.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import { Avatar } from "@mui/material";
import useAEPoc from "../useAEPoc";
import { ChevronLeft, UserPlus } from "lucide-react";

import AuditProjectPhases from "./AuditProjectPhases";
import ScopingView from "../Scoping/ScopingView";
import { useNavigate } from "react-router-dom";
import { useCallback, useState } from "react";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { useDispatch, useSelector } from "react-redux";
import { setSearchFilter } from "../../../redux/qstnrFilterSlice";
import { RootState } from "../../../redux/store";

const AEPocQstnr = () => {
  const { project } = useAEPoc();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleback = () => {
    navigate("/landing/project-aepoc");
  };

  const handleAE = () => {
    navigate("/landing/project-aepoc/aeia");
  };

  const qstnrFilters = useSelector((state: RootState) => state.qstnrFilters);

  const [localSearchValue, setLocalSearchValue] = useState(qstnrFilters.search);

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setLocalSearchValue(value);
     debouncedSearch(value);
  };

  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 700),
    [dispatch]
  );

  return (
    <>
      <div className={style.container}>
        <div className={style.PLHeader}>
          <ChevronLeft className={style.leftarrow} onClick={handleback} />
          <Avatar className={style.avatar}>
            <img
              src="https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD"
              alt="HDFC"
              className={style.avatarImage}
            />
          </Avatar>
          <div>
            <h1 className={style.PLHeading}>{project?.projectName}</h1>
          </div>
        </div>
        <div className={style.userplusIcon}>
          <UserPlus onClick={handleAE} />
        </div>
      </div>

      <AuditProjectPhases />

      <div>
        <SearchBar
          value={localSearchValue}
          placeholder="Search Questionnaire"
          className={style.searchbar}
          onChange={handleSearchChange}
        />
      </div>

      <ScopingView />
    </>
  );
};

export default AEPocQstnr;
