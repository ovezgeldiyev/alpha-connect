import React, { useState } from "react";
import styles from "../company-profile.module.scss";
import Upload from "@/components/upload/upload";
import { TextField } from "@/components/text-field/text-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import { deleteIcon, editIcon } from "@/constants/SVG";
import { samplesList } from "@/constants/modul";

const Step4 = () => {
  return (
    <>
      <div className={styles["brandNote"]}>
        <ul>
          <li>Provide 3–5 writing samples you wrote yourself</li>
          <li>Samples must be at least 100 words</li>
          <li>Accepted formats: LinkedIn posts, emails, blogs, etc</li>
        </ul>
      </div>
      <div className={styles["brandAdd"]}>
        <div className={styles["brandAdd__input"]}>
          <TextField
            label={"Add Your Writing Samples"}
            row={5}
            placeholder="Paste your text or upload a document. Minimum 3 samples."
            type="text"
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <p>
          {" "}
          <i>OR</i>{" "}
        </p>
        <Upload />
        <div className={styles["brandAdd__foot"]}>
          <CustomButton title="Add" styleType="dark" size={"sm"} />
        </div>
      </div>
      <div className={styles["samples"]}>
        <div className={styles["samples__title"]}>
          <h6>
            Samples
          </h6>
        </div>
        <div className={styles["samples__col"]}>
          {samplesList.map((item) => (
            <SampleItem itemData={item} key={item.id} />
          ))}
        </div>
      </div>
    </>
  );
};

const SampleItem = ({itemData}) => {
  return (
    <div className={styles["samplesItem"]}>
      <div className={styles["samplesItem__text"]}>
        <p>{itemData.text}</p>
      </div>
      <div className={styles["samplesItem__row"]}>
        <p>
          Word Count: <b>{itemData.words} words</b>
        </p>
        <div className={styles["samplesItem__action"]}>
          <button type="button">{editIcon}</button>
          <button type="button">{deleteIcon}</button>
        </div>
      </div>
    </div>
  );
};

export default Step4;
