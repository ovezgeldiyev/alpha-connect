import React from "react";
import styles from "../dashboard.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { starGrad } from "@/constants/SVG";
import classNames from "classnames";

const Report = ({ setModal }) => {
  const closeModal = () => setModal(null);

  return (
    <div className={styles["report"]}>
      <div className={styles["report__top"]}>
        <h5>Email Deliverability Drop</h5>
        <p>
          Bounce rate increased from <b>1.2%</b> to <span>6.4%</span> in 24h.
        </p>
        <span className={styles["report__tag"]}>
          SaaS Lead Magnet Launch
        </span>
      </div>

      <div className={styles["reportInfo"]}>
        <div className={styles["reportInfo__row"]}>
          <p className="sm">Detected</p>
          <p>Oct 12, 2025 — 10:45 AM</p>
        </div>

        <div className={styles["reportInfo__row"]}>
          <div className={styles["reportInfo__text"]}>
            <p className="sm">Severity Level</p>
          </div>
          <div
            className={classNames(
              styles["reportInfo__status"],
              styles["critical"]
            )}
          >
            <span></span>
            Critical
          </div>
        </div>

        <div className={styles["reportInfo__row"]}>
          <div className={styles["reportInfo__text"]}>
            <p className="sm">Confidence Level</p>
          </div>
          <div
            className={classNames(
              styles["reportInfo__status"],
              styles["active"]
            )}
          >
            94% Confidence
          </div>
        </div>
      </div>

      <div className={styles["reportNote"]}>
        <div className={styles["reportNote__top"]}>
          <span>{starGrad}</span>
          <div className={styles["reportNote__tag"]}>
            AI Suggestion
          </div>
        </div>
        <p>
          Pause campaign and verify sender domain SPF/DKIM configuration.
        </p>
      </div>

      <div className={styles["report__foot"]}>
        <CustomButton
          title="Dismiss"
          styleType="back"
          size="sm"
          onClick={closeModal}
        />
        <CustomButton
          title="Pause Campaign"
          styleType="primary"
          size="sm"
          onClick={closeModal}
        />
      </div>
    </div>
  );
};

export default Report;
