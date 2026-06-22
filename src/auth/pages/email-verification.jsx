import React from "react";
import styles from "../auth.module.scss";
import { Link } from "react-router-dom";
import { infoIcon } from "@/constants/SVG";

const EmailVerification = () => {
  return (
    <form className={styles["form"]}>
      <div className={styles["form__title"]}>
        <h3 className="sm">Verify your email address</h3>
        <p className="big">
          We sent an email to
          <b> sample@game.com</b>
        </p>
      </div>
      <div className={styles["form__note"]}>
        <span>{infoIcon}</span>
        <h6>Check your email to confirm</h6>
        <p>
          You've successfully signed up. Please check your email to confirm your
          account before signing in to your dashboard.
        </p>
      </div>
      <div className={styles["form__foot"]}>
        <p>
          Already have an account? <Link to="/auth/">Sign In</Link>
        </p>
      </div>
    </form>
  );
};

export default EmailVerification;
