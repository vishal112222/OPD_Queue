import React from 'react';
import Correct from '../../common/assets/correct.png'; // Ensure this image path is correct
import styles from './Confirmation.module.css';
import { useDispatch } from 'react-redux';
import { setOpenConfirmationModal} from '../../redux/confirmPhoneSlice'; // Verify action exists
import { useConfirmation } from './useConfirmation';
// import { navigation } from './useConfirmation';

const Confirmation = ({ onClose }) => {
  const dispatch = useDispatch();
  const { sendEmailAndNavigate } = useConfirmation();

  return (
    <div className={styles["main-container"]}>
      <div className={`${styles["card"]} ${styles["textCenter"]}`}>
        <div className={styles["card-body"]}>
          <button
            type="button"
            className={styles["btn-close"]}
            aria-label="Close"
            onClick={onClose}
          >×</button>
          <img src={Correct} alt="Success" className={styles.correct} />
          <h5 className={styles["card-title"]}>YOUR PART IS DONE.</h5>
          <p className={styles["card-text"]}>
            Your security is our utmost priority. Once we have verified your details, <br />
            we will approve your account. It can take up to 3 working days.
          </p>
          <button
            className={`${styles["btn-primary"]} btn-primary`}
            onClick={async () => {
              // await sendEmailAndNavigate();
              dispatch(setOpenConfirmationModal(false)); // Closes the modal
              navigation();
            }}
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
};

export default Confirmation;