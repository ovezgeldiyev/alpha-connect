import React, { useState } from "react";
import styles from "../create.module.scss";
import CustomSelect from "@/components/custom-select/custom-select";
import {
  campaignGoalList,
  campaignTargetList,
  campaignTimingList,
} from "@/constants/modul";
import { FormField } from "@/components/form-field/form-field";
import { TextField } from "@/components/text-field/text-field";
import classNames from "classnames";
import { starsIcon } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { motion } from "framer-motion";

const CreateCampaign = ({ onNext, onCancel }) => {
  const [timingType, setTimingType] = useState(null);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      exit={{ opacity: 0, y: 10 }}
      className={styles["create"]}
    >
      <div className={styles["create__title"]}>
        <h3 className="sm">Create New Campaign</h3>
        <p>Define your campaign objective and messaging strategy.</p>
      </div>

      <div className={styles["createContent"]}>
        <div className={styles["createContent__title"]}>
          <h6>Campaign Goal</h6>
          <p>
            Choose the objective that defines what this campaign is meant to
            achieve.
          </p>
        </div>
        <CustomSelect
          list={campaignGoalList}
          placeholder={"Select campaign goal"}
        />
      </div>

      <div className={styles["createContent"]}>
        <div className={styles["createContent__title"]}>
          <h6>Select Audience</h6>
          <p>
            Select the group of leads or customers this campaign should target.
          </p>
        </div>
        <CustomSelect
          list={campaignTargetList}
          placeholder={"Select target audience"}
        />
      </div>

      <div className={styles["createContent"]}>
        <div className={styles["createContent__title"]}>
          <h6>Initial Message</h6>
          <p>
            Craft the first touchpoint your audience will receive. Use AI to
            help shape tone.
          </p>
        </div>

        <div className={styles["createContent__input"]}>
          <FormField type="text" placeholder={"Subject Line"} />
        </div>

        <div className={styles["createContent__input"]}>
          <TextField
            row={5}
            placeholder="Write the first message for your campaign"
            type="text"
          />
          <button type="button">
            <span>
              {starsIcon}
              Generate with AI
            </span>
          </button>
        </div>
      </div>

      <div className={styles["createContent"]}>
        <div className={styles["createContent__title"]}>
          <h6>Schedule Timing</h6>
          <p>
            Define when messages should be delivered, manually or with AI
            optimization.
          </p>
        </div>

        <label
          className={classNames(
            styles["check"],
            timingType === "manual" && styles["active"],
          )}
        >
          <div className={styles["check__box"]}>
            <input
              type="radio"
              name="timing"
              checked={timingType === "manual"}
              onChange={() => setTimingType("manual")}
            />
            <span></span>
          </div>
          <p>Manual Schedule</p>
        </label>

        <div className={styles["createContent__select"]}>
          <CustomSelect
            list={campaignTimingList}
            selected={campaignTimingList[1]}
            placeholder={"Select timing"}
            styleType={"sm"}
            disabled={timingType === "ai"}
          />
        </div>

        <label
          className={classNames(
            styles["check"],
            timingType === "ai" && styles["active"],
          )}
        >
          <div className={styles["check__box"]}>
            <input
              type="radio"
              name="timing"
              checked={timingType === "ai"}
              onChange={() => setTimingType("ai")}
            />
            <span></span>
          </div>
          <p>Use AI Auto Timing (Recommended)</p>
        </label>
      </div>

      <div className={styles["create__foot"]}>
        <CustomButton title="Cancel" styleType="secondary" onClick={onCancel} />
        <CustomButton title="Next" styleType="primary" onClick={onNext} />
      </div>
    </motion.div>
  );
};

export default CreateCampaign;
