import React from "react";
import styles from "../performance-monitor.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { analyticsIcon, downloadIcon } from "@/constants/SVG";
import {
  growthInfoList,
  performanceReport,
  performanceSummary,
} from "@/constants/modul";
import classNames from "classnames";

const Report = () => {
  return (
    <div className={styles["report"]}>
      <div className={styles["report__title"]}>
        <h5>Automated Reporting</h5>
        <CustomButton
          title={"Generate Custom Report"}
          styleType="secondary"
          icon={analyticsIcon}
          iconPos={"left"}
        />
      </div>
      <div className={styles["report__row"]}>
        <div className={styles["reportContent"]}>
          <div className={styles["title"]}>
            <h6>Daily Performance Summaries</h6>
            <button type="button">{downloadIcon}</button>
          </div>
          <div className={styles["reportContent__grid"]}>
            {performanceSummary.map((item, index) => {
              return <ReportCard itemData={item} key={index} />;
            })}
          </div>
        </div>
        <div className={styles["reportContent"]}>
          <div className={styles["title"]}>
            <h6>
              Weekly Strategy Reports <span>Oct 6 - 12</span>
            </h6>
            <button type="button">{downloadIcon}</button>
          </div>
          <div className={styles["reportContent__col"]}>
            {performanceReport.map((item, index) => {
              return <ReportItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
      <div className={styles["growth"]}>
        <div className={styles["title"]}>
          <h6>Monthly Growth Analysis</h6>
          <button type="button">{downloadIcon}</button>
        </div>
        <div className={styles["growth__row"]}>
          {growthInfoList.map((item, index) => {
            return <InfoItem itemData={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};
const ReportCard = ({ itemData }) => {
  return (
    <div className={styles["reportCard"]}>
      <h6 className="sm">{itemData.title}</h6>
      <h5>{itemData.number}</h5>
    </div>
  );
};
const ReportItem = ({ itemData }) => {
  return (
    <div className={styles["reportItem"]}>
      <div
        className={classNames(styles["reportItem__title"], {
          [styles.positive]: itemData.resultStatus === "positive",
          [styles.negative]: itemData.resultStatus === "negative",
        })}
      >
        <p className="sm">{itemData.title}</p>
        <h6>{itemData.result}</h6>
      </div>
      {itemData.ctr && (
        <div
          className={classNames(styles["reportItem__col"], {
            [styles.positive]: itemData.ctrStatus === "positive",
            [styles.negative]: itemData.ctrStatus === "negative",
          })}
        >
          <p className="sm">CTR</p>
          <h6>{itemData.ctr}</h6>
        </div>
      )}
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
      </div>
      <div
        className={classNames(styles["infoItem__rate"], {
          [styles.positive]: itemData.status === "positive",
          [styles.negative]: itemData.status === "negative",
        })}
      >
        {itemData.icon}
        <p className="sm">
          <b>{itemData.rate}</b> {itemData.period}
        </p>
      </div>
    </div>
  );
};
export default Report;
