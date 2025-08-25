import { Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import PrimaryButton from "../../../../common/ui/PrimaryButton";
import SearchBar from "../../../../common/ui/SearchBar";
import styles from "../QstnrAdmin.module.css";
import DefineQstr from "../../DefineQstnr/DefineQstnrs";
import { useQstnrAdmin } from "../useQstnrAdmin"; 

const QstnrHeader = () => {
  const { handleNewQuestionnaire, handleClose, open,  localSearch,
    setSearchValue } = useQstnrAdmin();
 
  return (
    <div>
      <div className={styles.headerContainer}>
        <Typography variant="h2">Questionnaire Repository</Typography>

        <div className={styles.rightSection}>
          <div>
            <PrimaryButton
              className={styles.createQstnrbutton}
              onClick={handleNewQuestionnaire}
              startIcon={<AddIcon />}
            >
              Create Questionnaire
            </PrimaryButton>
          </div>
          <div>
            <SearchBar
              value={localSearch}
              onChange={(e) =>  setSearchValue(e.target.value)}
            />
          </div>
        </div>
      </div>

      {open && <DefineQstr open={open} handleClose={handleClose} />}
    </div>
  );
};

export default QstnrHeader;


