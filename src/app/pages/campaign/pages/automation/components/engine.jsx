import React from "react";
import styles from "../automation.module.scss";
import { engineInfoList } from "@/constants/modul";
import classNames from "classnames";
import CampaignChart from "@/components/charts/campaign-chart";
import EngageChart from "@/components/charts/engage-chart/engage-chart";

const Engine = () => {
  return (
    <div className={styles["engine"]}>
      <div className={styles["engine__title"]}>
        <h5>Smart Timing Engine</h5>
      </div>
      <div className={styles["info"]}>
        {engineInfoList.map((item, index) => {
          return <InfoItem itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["engine__row"]}>
        <div className={styles["engineCol"]}>
          <div className={styles["engineCol__title"]}>
            <h6>Audience Engagement</h6>
          </div>
          <div className={classNames(styles["engineCol__chart"], styles["sm"])}>
            <EngageChart />
          </div>
        </div>
        <div className={styles["engineCol"]}>
          <div className={styles["engineCol__title"]}>
            <h6>Performance Overview</h6>
            <div className={styles["labels"]}>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#2285E2" }}></span>
                Open
              </div>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#13AE6B" }}></span>
                Click
              </div>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#E26725" }}></span>
                Conversion
              </div>
            </div>
          </div>
          <div className={styles["engineCol__chart"]}>
            <CampaignChart />
          </div>
        </div>
      </div>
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
export default Engine;
