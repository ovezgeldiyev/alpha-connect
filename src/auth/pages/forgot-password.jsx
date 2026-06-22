import React from "react";
import styles from "../auth.module.scss";
import { FormField } from "@/components/form-field/form-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import { Link, useNavigate } from "react-router-dom";
import classNames from "classnames";

const ForgotPassword = () => {
  const navigate = useNavigate();
  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3 className="sm">Reset your password</h3>
        <p>
          Enter your email address and we'll send you a link to reset your
          password.
        </p>
      </div>
      <div className={styles["form__col"]}>
        <div className={styles["form__input"]}>
          <FormField
            type="email"
            label={"Email"}
            placeholder={"Enter your email address"}
          />
        </div>
      </div>
      <div className={classNames(styles["form__foot"], styles["big"])}>
        <CustomButton
          title="Send  Reset Link"
          styleType="primary"
          onClick={() => navigate("/auth/password-verification/")}
        />
        <p className="sm">
          Remember Your Password? <Link to="/auth">Sign in</Link>
        </p>
      </div>
    </form>
  );
};

export default ForgotPassword;
