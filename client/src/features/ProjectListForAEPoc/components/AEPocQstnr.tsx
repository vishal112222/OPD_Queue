import style from "./AEPocQstnr.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import { Avatar } from "@mui/material";
import useAEPoc from "../useAEPoc";
import { ChevronLeft, UserPlus } from "lucide-react";

import AuditProjectPhases from "./AuditProjectPhases";
import ScopingView from "../Scoping/ScopingView";
import { useNavigate } from "react-router-dom";
import { useCallback, useEffect, useState } from "react";
import { createDebounce } from "../../../common/hooks/useDebouncedValue";
import { useDispatch, useSelector } from "react-redux";
import { setSearchFilter } from "../../../redux/qstnrFilterSlice";
import { RootState } from "../../../redux/store";
import AEPocAssessmentView from "../assessment/AEPocAssessmentView";
import GapAndRemediationView from "../gapAndRemediation/GapAndRemediationView";

import useAxios from "../../../api/useAxios";
import { getClientSignedGetUrl } from "../../../api/client";

const PLACEHOLDER_IMAGE =
  "https://via.placeholder.com/40x40/4CAF50/FFFFFF?text=HD";

const AEPocQstnr = () => {
  const { project } = useAEPoc();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const axiosInstance = useAxios();

  const selectedProject = useSelector(
    (state: RootState) => state.projectView.selectedProject
  );

  const search = useSelector((state: RootState) => state.qstnrFilters.search);
  const activeTab = useSelector((state: RootState) => state.scoping.activeTab);

  const [localSearchValue, setLocalSearchValue] = useState(search);
  const [clientLogoUrl, setClientLogoUrl] =
    useState<string>(PLACEHOLDER_IMAGE);

  /* -------------------- Logo fetch -------------------- */
  useEffect(() => {
    const logoKey = project?.clientInfo?.companyLogo;

    if (!logoKey) {
      setClientLogoUrl(PLACEHOLDER_IMAGE);
      return;
    }

    const fetchLogo = async () => {
      try {
        const response = await getClientSignedGetUrl(
          axiosInstance,
          logoKey
        );
        setClientLogoUrl(response.data.signedUrl);
      } catch (error) {
        console.error("Failed to fetch client logo", error);
        setClientLogoUrl(PLACEHOLDER_IMAGE);
      }
    };

    fetchLogo();
  }, []);

  /* -------------------- Navigation -------------------- */
  const handleback = () => {
    navigate("/landing/project-aepoc");
  };

  const handleAE = () => {
    navigate("/landing/project-aepoc/aeia");
  };

  /* -------------------- Search -------------------- */
  const debouncedSearch = useCallback(
    createDebounce((...args: unknown[]) => {
      const value = args[0] as string;
      dispatch(setSearchFilter(value));
    }, 700),
    [dispatch]
  );

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocalSearchValue(value);
    debouncedSearch(value);
  };

  return (
    <>
      {/* ---------------- Header ---------------- */}
      <div className={style.container}>
        <div className={style.PLHeader}>
          <ChevronLeft className={style.leftarrow} onClick={handleback} />

          <Avatar className={style.avatar}>
            <img
              src={clientLogoUrl}
              alt={project?.projectName || "Client Logo"}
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

      {/* ---------------- Phase info ---------------- */}
      <div className={style.phaseContainer}>
        <div className={style.mobileContainer}>
          <span className={style.projectName}>
            {project?.currentAuditStage === "assessment" &&
              project?.projectName}
            {project?.currentAuditStage === "scoping" &&
              "My Questionnaires"}
            {project?.currentAuditStage === "gapAndRemediation" &&
              project?.projectName}
          </span>
          <br />
          <span>
            Ongoing phase:{" "}
            {selectedProject?.currentAuditStage === "gapAndRemediation"
              ? "Gap"
              : selectedProject?.currentAuditStage}
          </span>
        </div>

        <div className={style.disabledWrapper}>
          <AuditProjectPhases />
        </div>
      </div>

      {/* ---------------- Search ---------------- */}
      {activeTab === "Questionnaire" &&
      project?.currentAuditStage === "scoping" ? (
        <div className={style.searchBarContainer}>
          <SearchBar
            value={localSearchValue}
            placeholder="Search Questionnaire"
            className={style.searchbar}
            onChange={handleSearchChange}
          />
        </div>
      ) : null}

      {/* ---------------- Views ---------------- */}
      {project?.currentAuditStage === "assessment" && (
        <AEPocAssessmentView />
      )}

      {project?.currentAuditStage === "scoping" && <ScopingView />}

      {project?.currentAuditStage === "scoping" && (
        <div className={style.noteContainer}>
          <p className={style.note}>
            • Mandatory to complete all attached questionnaires.
          </p>
        </div>
      )}

      {project?.currentAuditStage === "gapAndRemediation" && (
        <GapAndRemediationView />
      )}
    </>
  );
};

export default AEPocQstnr;
