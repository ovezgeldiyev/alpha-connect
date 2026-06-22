import React from "react";
import styles from "../project-profile.module.scss";
import { FormField } from "@/components/form-field/form-field";
import CustomSelect from "@/components/custom-select/custom-select";
import { companyList } from "@/constants/modul";
import { TextField } from "@/components/text-field/text-field";
const Step1 = () => {
  return (
    <div className={styles["info"]}>
      <div className={styles["info__input"]}>
        <FormField
          type="text"
          label={"Project Name"}
          placeholder={"Your product profile name goes here"}
        />
      </div>
      <div className={styles["info__input"]}>
        <TextField
          label={"Project Description"}
          row={7}
          placeholder="Briefly describe what this project is about…"
          type="text"
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <div className={styles["info__input"]}>
        <CustomSelect
          label="Select Company"
          list={companyList}
          styleType="uniq"
          selected={companyList[0]}
          placeholder="Company Name"
        />
      </div>
    </div>
  );
};

export default Step1;
