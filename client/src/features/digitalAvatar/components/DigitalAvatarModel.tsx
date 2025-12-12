import { Modal } from "@mui/material";
import styles from "../DigitalAvatar.module.css";
import PrimaryButton from "../../../common/ui/PrimaryButton";
import { setSelectedAvatar } from "../../../redux/DigitalAvatarSlice";
import { useAppDispatch } from "../../../redux/store";
import { device } from "../../../redux/projectManagementSlice";



interface DigitalAvatarModelProps {
  openModal: boolean;
  setOpenModal: (open: boolean) => void;
  handleViewQSTNR: (qstnr: device) => void;
  SelectedQstnrItemforAvatar: device | null; 
}
const DigitalAvatarModel = ({
  openModal,
  setOpenModal,
  handleViewQSTNR,
  SelectedQstnrItemforAvatar,
}: DigitalAvatarModelProps) => {
  const dispatch = useAppDispatch();
  return (
    <div className={styles.modalMainConatainer}>
      <Modal open={openModal} onClose={() => setOpenModal(false)}>
        <div className={styles.modalCenterWrapper}>
          <div className={styles.modalContainer}>
            <h2 className={styles.modalTitle}>
              How do you want to attempt the assessment?
            </h2>

            <div className={styles.modalButtons}>
              <PrimaryButton
                onClick={() => {
                  if (!SelectedQstnrItemforAvatar) return;
                  setOpenModal(false);
                  dispatch(setSelectedAvatar("manual"));
                  handleViewQSTNR(SelectedQstnrItemforAvatar);
                }}
              >
                Manual
              </PrimaryButton>

              <PrimaryButton
                onClick={() => {
                  if (!SelectedQstnrItemforAvatar) return;
                  setOpenModal(false);
                  dispatch(setSelectedAvatar("avatar"));
                  handleViewQSTNR(SelectedQstnrItemforAvatar);
                }}
              >
                Avatar
              </PrimaryButton>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default DigitalAvatarModel;
