import React, { useState } from "react";
import styles from "../dashboard.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { Dropdown } from "@/components/dropdown/dropdown";
import { dotsIcon } from "@/constants/SVG";
import { dashDecisionList } from "@/constants/modul";
import classNames from "classnames";

const Decisions = () => {
  return (
    <div className={styles["decisions"]}>
      <div className={styles["decisions__title"]}>
        <h5>Strategic Decisions Queue</h5>
        <p>
          AI-generated actions waiting for your review to guide ongoing
          automation strategies.
        </p>
      </div>
      <div className={styles["decisions__col"]}>
        {dashDecisionList.map((item, index) => {
          return <DecisionsItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const DecisionsItem = ({ itemData }) => {
  const [active, setActive] = useState(false);

  const getStatusClass = (confidence) => {
    if (confidence >= 90) return "high";
    if (confidence >= 60) return "middle";
    return "low";
  };

  return (
    <div className={styles["decisionsItem"]}>
      <div className={styles["decisionsItem__top"]}>
        <div className={styles["decisionsItem__title"]}>
          <h6>{itemData.title}</h6>
          <span className={styles["decisionsItem__tag"]}>{itemData.tag}</span>
        </div>
        <p className="sm">{itemData.text}</p>
      </div>
      <div className={styles["decisionsItem__row"]}>
        <div
          className={classNames(
            styles["decisionsItem__status"],
            styles[getStatusClass(itemData.confidence)],
          )}
        >
          {itemData.confidence}% Confidence
        </div>
        <div className={styles["decisionsItem__action"]}>
          <CustomButton title={"Approve"} styleType="dark" onClick={() => {}} />
          <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
            <div className={styles["dots__item"]}>Edit Focus</div>
            <div className={styles["dots__item"]}>Delete Focus</div>
          </Dropdown>
        </div>
      </div>
    </div>
  );
};
export default Decisions;
