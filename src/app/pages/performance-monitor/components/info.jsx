import { performanceInfoList } from "@/constants/modul";
import styles from "../performance-monitor.module.scss";

const Info = () => {
  return (
    <div className={styles["info"]}>
      {performanceInfoList.map((item, index) => {
        return <InfoItem itemData={item} key={index} />;
      })}
    </div>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["infoItem"]}>
      <div className={styles["infoItem__title"]}>
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <div className={styles["infoItem__content"]}>
        <h5>{itemData.number}</h5>
        {itemData.text && <p className="sm">{itemData.text}</p>}
      </div>
    </div>
  );
};
export default Info;
