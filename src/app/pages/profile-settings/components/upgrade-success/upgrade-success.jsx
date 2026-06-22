import React from "react";
import styles from "./upgrade-success.module.scss";
import success from "@/assets/images/icons/success.svg";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const UpgradeSuccess = () => {
  const navigate = useNavigate();
  return (
    <div className={styles["success"]}>
      <div className={styles["success__icon"]}>
        <img src={success} alt="success" />
      </div>
      <div className={styles["success__title"]}>
        <h3 className="sm">Your plan has been upgraded!</h3>
        <p>
          You now have access to more sending power, advanced AI features, and
          deeper automation controls.
        </p>
      </div>
      <div className={styles["success__foot"]}>
        <CustomButton
          title="Go Back to Dashboard"
          styleType="primary"
          onClick={() => navigate("/app/dashboard")}
        />
      </div>
    </div>
  );
};

export default UpgradeSuccess;
