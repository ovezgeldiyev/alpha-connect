import React from "react";
import styles from "../auth.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";
import classNames from "classnames";
import success from "@/assets/images/icons/success.svg";

const PasswordSuccess = () => {
  const navigate = useNavigate();
  return (
    <form className={styles["form"]}>
      <div className={styles["form__icon"]}>
        <img src={success} alt="success" />
      </div>
      <div className={styles["form__title"]}>
        <h3 className="sm">Password Reset Successfully</h3>
        <p>
          Your password has been updated. You can now log in securely with your
          new credentials.
        </p>
      </div>
      <div className={classNames(styles["form__foot"], styles["big"])}>
        <CustomButton
          title="Go to Login"
          styleType="primary"
          onClick={() => navigate("/auth/")}
        />
      </div>
    </form>
  );
};

export default PasswordSuccess;
