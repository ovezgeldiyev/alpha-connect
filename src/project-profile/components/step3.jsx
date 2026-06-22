import React from "react";
import styles from "../project-profile.module.scss";
import { TextField } from "@/components/text-field/text-field";
import { FormField } from "@/components/form-field/form-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import avatar from "@/assets/images/placeholder.webp";

const Step3 = () => {
  return (
    <>
      <div className={styles["info"]}>
        <div className={styles["info__col"]}>
          <div className={styles["info__input"]}>
            <FormField
              type="text"
              label={"Competitor Name"}
              placeholder={"Your competitor name here"}
            />
          </div>
          <div className={styles["info__input"]}>
            <FormField
              type="text"
              styleType="uniq"
              urlStart="https://"
              label={"Company Website"}
              placeholder={"Your company name here"}
            />
          </div>
          <div className={styles["info__input"]}>
            <TextField
              label={"What Makes Your Project Better?"}
              row={5}
              placeholder="Your competitor name here"
              type="text"
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>
          <div className={styles["info__col-foot"]}>
            <CustomButton title="Add" styleType="dark" size={"sm"} />
          </div>
        </div>
        <div className={styles["infoNote"]}>
          <div className={styles["infoNote__profile"]}>
            <div className={styles["infoNote__avatar"]}>
              <img src={avatar} alt="avatar" />
            </div>
            <div className={styles["infoNote__name"]}>
              <h6>Payee wax Inc</h6>
              <p>www.payeewax.co</p>
            </div>
          </div>
          <div className={styles["infoNote__text"]}>
            <p>
              A digital insurance comparison platform that helps users evaluate
              multiple annuity and life insurance products side-by-side with
              simplified decision tools.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Step3;
