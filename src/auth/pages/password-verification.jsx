import React from "react";
import styles from "../auth.module.scss";
import { Link } from "react-router-dom";
import { infoIcon } from "@/constants/SVG";

const PasswordVerification = () => {
  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3 className="sm">Reset your password</h3>
        <p>
          Enter your email address and we'll send you a link to reset your
          password.
        </p>
      </div>
      <div className={styles["form__note"]}>
        <span>{infoIcon}</span>
        <h6>An email has been sent to your mailbox.</h6>
        <p>
          Click on the link in your email to continue to reset your password
        </p>
      </div>
      <div className={styles["form__foot"]}>
        <p className="sm">
          Didn’t get a link? <Link to="/auth">Resend</Link>
        </p>
      </div>
    </form>
  );
};

export default PasswordVerification;
