import AEPocHeader from "./components/AEPocHeader";
import AEPocCard from "./components/AEPocCard";
import style from "./components/AEPoc.module.css";

const ProjectListForAEPoc = () => {
  return (
    <div className={style.topcontainer}>
      <AEPocHeader />
      <AEPocCard />
    </div>
  );
};

export default ProjectListForAEPoc;
