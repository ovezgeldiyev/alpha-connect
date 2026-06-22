import React from "react";
import styles from "../automation.module.scss";
import { rocketIcon } from "@/constants/SVG";
import CustomSelect from "@/components/custom-select/custom-select";
import { CustomButton } from "@/components/custom-button/custom-button";
import {
  campaignGoalList,
  campaignProductList,
  campaignTargetList,
  campaignTimingList,
} from "@/constants/modul";

const Generate = () => {
  return (
    <div className={styles["generate"]}>
      <div className={styles["generate__title"]}>
        <h5>
          Quick Campaign with Alpha <span>AI</span>
        </h5>
        <p>
          Alpha AI will design a personalized, goal-based campaign using your
          selected audience segment, product profile, and tone.
        </p>
      </div>
      <div className={styles["generate__row"]}>
        <div className={styles["generate__select"]}>
          <CustomSelect
            label={"Campaign Goal"}
            list={campaignGoalList}
            styleType={"dark"}
            placeholder={"Choose what you want to achieve"}
          />
        </div>
        <div className={styles["generate__select"]}>
          <CustomSelect
            label={"Product / Services"}
            list={campaignProductList}
            styleType={"dark"}
            placeholder={"Select the product the campaign promotes"}
          />
        </div>
        <div className={styles["generate__select"]}>
          <CustomSelect
            label={"Target Audience"}
            list={campaignTargetList}
            styleType={"dark"}
            placeholder={"Choose which segment to target"}
          />
        </div>
        <div className={styles["generate__select"]}>
          <CustomSelect
            label={"Trigger Timing"}
            list={campaignTimingList}
            styleType={"dark"}
            placeholder={"When should campaign start?"}
          />
        </div>
      </div>
      <div className={styles["generate__foot"]}>
        <CustomButton
          title={"Generate Campaign"}
          styleType="primary"
          icon={rocketIcon}
          iconPos="left"
        />
      </div>
    </div>
  );
};

export default Generate;
