import React from "react";
import styles from "../project-profile.module.scss";
import { audienceType, demographicsType } from "@/constants/modul";
import CustomSelect from "@/components/custom-select/custom-select";
import { FormField } from "@/components/form-field/form-field";
import { TextField } from "@/components/text-field/text-field";

const Step2 = () => {
  return (
    <>
      <div className={styles["info"]}>
        <div className={styles["info__col"]}>
          <div className={styles["info__input"]}>
            <CustomSelect
              label={"Primary Audience"}
              list={audienceType}
              placeholder={"Select your audience type"}
            />
          </div>
          <div className={styles["info__input"]}>
            <CustomSelect
              label={"Target Demographics"}
              list={demographicsType}
              placeholder={"Select your demographics type"}
            />
          </div>
          <div className={styles["info__input"]}>
            <FormField
              type="text"
              label={"Regions"}
              placeholder={"Enter your region market"}
            />
            <div className={styles["info__input-row"]}>
              <p>Suggested:</p>
              <div className={styles["info__input-tags"]}>
                <span>UK</span>
                <span>USA</span>
                <span>Canada</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["info__col"]}>
          <h6>
            Value Proposition Statement
          </h6>
          <div className={styles["info__input"]}>
            <TextField
              label={
                "Describe what makes your product unique and why customers should care"
              }
              row={7}
              placeholder="What core value does this project offer your audience?"
              type="text"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Step2;
