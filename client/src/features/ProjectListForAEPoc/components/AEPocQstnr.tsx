import style from "../components/AEPoc.module.css";
import SearchBar from "../../../common/ui/SearchBar";
import {
  Box,
  Button,
  ButtonGroup,
  FormControl,
  Modal,
  Typography,
} from "@mui/material";
import SelectDropdown from "../../../common/ui/SelectDropdown";
import useAEPoc from "../useAEPoc";
import { scopingQSTRNR } from "../../../redux/projectManagementSlice";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { Building2 } from "lucide-react";
import { useState } from "react";
import { setSelectedAvatar } from "../../../redux/DigitalAvatarSlice";

const AEPocQstnr = () => {
  const {
    handleQstnrChange,
    complianceType,
    currentTab,
    setCurrentTab,
    project,
    handleViewQSTNR,
    scopingDataArray,
    filters,
    setSelectedFilter,
    selectedFilter,
    dispatch,
  } = useAEPoc();
  const [openModal, setOpenModal] = useState(false);
  const [selectedQstnrItem, setSelectedQstnrItem] = useState<scopingQSTRNR | null>(null);

  return (
    <>
      <div className={style.container}>
        <div className={style.PLHeader}>
          <div>
            <h1 className={style.PLHeading}>{project?.projectName}</h1>
          </div>
          <div className={style.PLSearch}>
            <SearchBar value="search" onChange={() => {}} />
          </div>
        </div>
        {/* Header Section */}
        <div className={style.header}>
          <FormControl className={style.dropdown}>
            <SelectDropdown
              title="Compliance Type"
              options={[
                { value: "PCIDSS", label: "PCI DSS" },
                { value: "ISO27001", label: "ISO 27001" },
                { value: "SOC2", label: "SOC 2" },
                { value: "HIPAA", label: "HIPAA" },
                { value: "GDPR", label: "GDPR" },
              ]}
              value={complianceType}
              onChange={handleQstnrChange}
            />
          </FormControl>

          <ButtonGroup className={style.tabGroup}>
            <Button
              className={`${style.tabButton} ${
                currentTab === "In Progress"
                  ? style.activeTab
                  : style.inactiveTab
              }`}
              onClick={() => setCurrentTab("In Progress")}
            >
              In Progress
            </Button>
            <Button
              className={`${style.tabButton} ${
                currentTab === "Completed" ? style.activeTab : style.inactiveTab
              }`}
              onClick={() => setCurrentTab("Completed")}
            >
              Completed
            </Button>
          </ButtonGroup>
        </div>
      </div>
      <div className={style.mobileContainer}>
        <div className={style.PLHeader}>
          <Building2 size={29} />
          <div className={style.PLSearch}>
            <SearchBar value="search" onChange={() => {}} />
          </div>
        </div>
        <div className={style.headerContainer}>
          <h1 className={style.PLHeading}>{project?.projectName}</h1>
        </div>

        {/* Mobile Filters */}
        <div className={style.mobileFilters}>
          {filters.map((filter) => (
            <button
              key={filter}
              className={`${style.filterButton} ${
                selectedFilter === filter ? style.filterButtonActive : ""
              }`}
              onClick={() => setSelectedFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>
      <div className={style.questionnaireContainer}>
        {scopingDataArray.map((qstnr: scopingQSTRNR) => (
          <div className={style.questionnaireCard}>
            <div className={style.cardContentWrapper}>
              <Typography className={style.titleText}>{qstnr.title}</Typography>
              <hr className={style.divider} />
              <div className={style.assignmentSection}>
                <Typography className={style.assignmentInfo}>
                  Assigned On:{" "}
                  {qstnr.createDtTime
                    ? new Date(qstnr.createDtTime).toLocaleDateString()
                    : "N/A"}
                </Typography>
              </div>
              <hr className={style.divider} />
              <Box className={style.progressSection}>
                <PrimaryButton
                  children="Begin"
                  onClick={() => {
                    setSelectedQstnrItem(qstnr);
                    setOpenModal(true);
                  }}
                />
              </Box>
            </div>
          </div>
        ))}
      </div>
      <div className={style.modalMainConatainer}>
        <Modal open={openModal} onClose={() => setOpenModal(false)}>
          <div className={style.modalCenterWrapper}>
            <div className={style.modalContainer}>
              <h2 className={style.modalTitle}>
                How do you want to attempt the assessment?
              </h2>

              <div className={style.modalButtons}>
                <PrimaryButton
                  onClick={() => {
                    setOpenModal(false);
                    dispatch(setSelectedAvatar("manual"))
                    handleViewQSTNR(selectedQstnrItem!);
                  }}
                >
                  Manual
                </PrimaryButton>

                <PrimaryButton
                  onClick={() => {
                    setOpenModal(false);
                    dispatch(setSelectedAvatar("avatar"))
                    handleViewQSTNR(selectedQstnrItem!);
                  }}
                >
                  Avatar
                </PrimaryButton>
              </div>
            </div>
          </div>
        </Modal>
      </div>
    </>
  );
};

export default AEPocQstnr;
