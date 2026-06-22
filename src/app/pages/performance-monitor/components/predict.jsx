import React from "react";
import styles from "../performance-monitor.module.scss";
import { arrowBig } from "@/constants/SVG";
import { predictList } from "@/constants/modul";
import classNames from "classnames";

const Predict = () => {
  return (
    <div className={styles["predict"]}>
      <div className={styles["predict__title"]}>
        <h5>Predictive Performance</h5>
      </div>
      <div className={styles["predict__row"]}>
        {predictList.map((item, index) => {
          return <PredictItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const PredictItem = ({ itemData }) => {
  return (
    <div className={styles["predictItem"]}>
      <div className={styles["predictItem__title"]}>
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <div className={styles["predictItem__row"]}>
        <div className={styles["predictItem__col"]}>
          <h5>{itemData.current}%</h5>
          <p className="sm">Current CTR</p>
        </div>
        {arrowBig}
        <div className={styles["predictItem__col"]}>
          <h5>{itemData.predicted}%</h5>
          <p className="sm">Predicted CTR</p>
        </div>
      </div>
      <div
        className={classNames(styles["predictItem__rate"], {
          [styles.positive]: itemData.status === "positive",
          [styles.negative]: itemData.status === "negative",
        })}
      >
        <span>{itemData.icon}</span>
        <p className="sm">{itemData.rate}</p>
      </div>
    </div>
  );
};
export default Predict;
