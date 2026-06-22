import React, { useState } from "react";
import { CustomButton } from "@/components/custom-button/custom-button";
import styles from "../profile-settings.module.scss";

const Security = ({ setModal }) => {
  const [twoFA, setTwoFA] = useState(true);

  return (
    <div className={styles["security"]}>
      <div className={styles["title"]}>
        <h5>Security & Login</h5>
        <p>
          Review your security setup and manage how you access your account.
          Keep your details secure to protect your data.
        </p>
      </div>

      <div className={styles["content__col"]}>
        <div className={styles["toggle"]}>
          <div className={styles["toggle__content"]}>
            <h6>Two-Factor Authentication</h6>
            <p>
              Add an extra layer of protection to your account by requiring a
              verification code during login.
            </p>
          </div>

          <label className={styles["toggle__box"]}>
            <input
              type="checkbox"
              checked={twoFA}
              onChange={() => setTwoFA((prev) => !prev)}
            />
            <span></span>
          </label>
        </div>
      </div>

      <div className={styles["content__col"]}>
        <div className={styles["toggle"]}>
          <div className={styles["toggle__content"]}>
            <h6>Update Password</h6>
            <p>Change your old password to a new one</p>
          </div>

          <CustomButton
            title="Change Password"
            styleType="secondary"
            size="sm"
            onClick={() => setModal("password")}
          />
        </div>
      </div>
    </div>
  );
};

export default Security;
