import React from "react";
import styles from "../dashboard.module.scss";
import { dashActionList } from "@/constants/modul";

const Actions = () => {
  return (
    <div className={styles["actions"]}>
      <div className={styles["actions__title"]}>
        <h5>Quick Actions</h5>
      </div>
      <div className={styles["actions__row"]}>
        {dashActionList.map((item, index) => {
          return <ActionItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const ActionItem = ({ itemData }) => {
  return (
    <div className={styles["actionsItem"]}>
      <span>{itemData.icon}</span>
      <p className="big">{itemData.text}</p>
    </div>
  );
};
export default Actions;
