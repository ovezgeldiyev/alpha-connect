import React from "react";
import styles from "../auth.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";
import classNames from "classnames";
import { PassField } from "@/components/pass-field/pass-field";
import { checkCircle } from "@/constants/SVG";

const ChangePassword = () => {
  const navigate = useNavigate();
  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3 className="sm">Change your password</h3>
        <p>Welcome back! Choose a new strong password and save it to proceed</p>
      </div>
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
      <div className={classNames(styles["form__foot"], styles["big"])}>
        <CustomButton
          title="Save New Password"
          styleType="primary"
          onClick={() => navigate("/auth/password-success/")}
        />
      </div>
    </form>
  );
};

export default ChangePassword;
