"use client";

import useAEPoc from "../../useAEPoc";
import style from "./Questionnaire.module.css";
import { setSelectedAvatar } from "../../../../redux/DigitalAvatarSlice";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import { Box, Modal, Typography } from "@mui/material";
import { scopingQSTRNR } from "../../../../redux/projectManagementSlice";
import { useState } from "react";
import { useSelector } from "react-redux";

interface QuestionnaireProps {
  scopingDataArray: scopingQSTRNR[];
  sortOption: string;
}

const Questionnaire = ({
  scopingDataArray,
  sortOption,
}: QuestionnaireProps) => {
  const { handleViewQSTNR, dispatch } = useAEPoc();

  const search = useSelector((state: any) => state.qstnrFilters.search);

  const [openModal, setOpenModal] = useState(false);
  const [selectedQstnrItem, setSelectedQstnrItem] =
    useState<scopingQSTRNR | null>(null);

  const filtered = scopingDataArray.filter((item) =>
    item.title?.toLowerCase().includes(search.toLowerCase())
  );

  // Apply sort if needed
  const sorted = [...filtered].sort((a, b) => {
    const titleA = a.title ?? "";
    const titleB = b.title ?? "";
    const dateA = a.createDtTime ? new Date(a.createDtTime).getTime() : 0;
    const dateB = b.createDtTime ? new Date(b.createDtTime).getTime() : 0;

    switch (sortOption) {
      case "name_asc":
        return titleA.localeCompare(titleB);

      case "name_desc":
        return titleB.localeCompare(titleA);

      case "newest":
        return dateB - dateA;

      case "oldest":
        return dateA - dateB;

      default:
        return 0;
    }
  });

  return (
    <>
      <div className={style.questionnaireContainer}>
        {sorted.map((qstnr) => (
          <div key={qstnr.id}>
            <div className={style.questionnaireCard}>
              <div className={style.cardContentWrapper}>
                <Typography className={style.titleText}>
                  {qstnr.title}
                </Typography>
                <div className={style.border} />
                <div className={style.assignmentSection}>
                  <Typography className={style.assignmentInfo}>
                    Assigned On:{" "}
                    {qstnr.createDtTime
                      ? new Date(qstnr.createDtTime).toLocaleDateString()
                      : "N/A"}
                  </Typography>
                </div>
                <div className={style.border} />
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
          </div>
        ))}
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
                      dispatch(setSelectedAvatar("manual"));
                      handleViewQSTNR(selectedQstnrItem!);
                    }}
                  >
                    Manual
                  </PrimaryButton>

                  <PrimaryButton
                    onClick={() => {
                      setOpenModal(false);
                      dispatch(setSelectedAvatar("avatar"));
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
      </div>
    </>
  );
};
export default Questionnaire;
