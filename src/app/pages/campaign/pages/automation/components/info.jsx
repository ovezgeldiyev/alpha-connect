import { campaignInfoList } from "@/constants/modul";
import styles from "../automation.module.scss";
import classNames from "classnames";

const Info = () => {
  return (
    <div className={styles["info"]}>
      {campaignInfoList.map((item, index) => {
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
        {itemData.range && <p className="sm">{itemData.range}</p>}
      </div>
      <div className={styles["infoItem__content"]}>
        <h5>{itemData.number}</h5>
        {itemData.rate ? (
          <div
            className={classNames(styles["infoItem__rate"], {
              [styles.positive]: itemData.status === "positive",
              [styles.negative]: itemData.status === "negative",
            })}
          >
            <span>{itemData.icon}</span>
            <p className="sm">{itemData.rate}</p>
          </div>
        ) : (
          <p className="sm">
            <span
              className={classNames({
                [styles.positive]: itemData.status === "positive",
                [styles.negative]: itemData.status === "negative",
              })}
            >
              {itemData.text}
            </span>
          </p>
        )}
      </div>
    </div>
  );
};
export default Info;
