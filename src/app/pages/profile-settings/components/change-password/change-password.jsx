import { checkCircle } from "@/constants/SVG";
import React from "react";
import styles from "./change-password.module.scss";
import { PassField } from "@/components/pass-field/pass-field";
import { CustomButton } from "@/components/custom-button/custom-button";

const ChangePassword = ({ setModal }) => {
  const closeModal = () => setModal(null);

  return (
    <div className={styles["form"]}>
      <div className={styles["form__col"]}>
        <div className={styles["form__input"]}>
          <PassField
            type="password"
            label={"Password"}
            placeholder={"*********"}
          />
        </div>
        <div className={styles["form__input"]}>
          <PassField
            type="password"
            label={"Confirm Password"}
            placeholder={"*********"}
          />
        </div>
      </div>
      <ul className={styles["form__list"]}>
        <li>
          <span>{checkCircle}</span>
          <p className="sm">Uppercase letters</p>
        </li>
        <li className={styles["active"]}>
          <span>{checkCircle}</span>
          <p className="sm">Lowercase letters</p>
        </li>
        <li className={styles["active"]}>
          <span>{checkCircle}</span>
          <p className="sm">Number</p>
        </li>
        <li>
          <span>{checkCircle}</span>
          <p className="sm">Special character (e.g. !?&lt;&gt;@#$%)</p>
        </li>
        <li>
          <span>{checkCircle}</span>
          <p className="sm">8 characters or more</p>
        </li>
      </ul>
      <div className={styles["form__foot"]}>
        <CustomButton
          title="Cancel"
          styleType="secondary"
          size={"sm"}
          onClick={closeModal}
        />
        <CustomButton
          title="Change Password"
          styleType="primary"
          size={"sm"}
          onClick={closeModal}
        />
      </div>
    </div>
  );
};

export default ChangePassword;
