import Correct from "../../common/assets/correct.png";
import styles from "./Confirmation.module.css";
import { useDispatch } from "react-redux";
import { setOpenConfirmationModal } from "../../redux/confirmPhoneSlice";
import { useNavigate } from "react-router-dom";
import PrimaryButton from "../../common/ui/PrimaryButton";

// import { navigation } from './useConfirmation'; 

const Confirmation = ({ onClose }: { onClose: () => void }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className={styles.mainContainer}>
      <div className={`${styles.card} ${styles.textCenter}`}>
        <div className={styles.cardBody}>
          <button
            type="button"
            className={styles.btnClose}
            aria-label="Close"
            onClick={onClose}
          >
            ×
          </button>
          <img src={Correct} alt="Success" className={styles.correct} />
          <h5 className={styles.cardTitle}>YOUR PART IS DONE.</h5>
          <p className={styles.cardText}>
            Your security is our utmost priority. Once we have verified your
            details, <br />
            we will approve your account. It can take up to 3 working days.
          </p>
          <PrimaryButton
            children={"Got it"}
            onClick={async () => {
              // await sendEmailAndNavigate();
              dispatch(setOpenConfirmationModal(false));
              navigate("/landing");
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default Confirmation;
