import React, { useState } from "react";
import styles from "../profile-settings.module.scss";

const Notifications = () => {
  const [settings, setSettings] = useState({
    performance: true,
    aiUpdates: true,
    leadAlerts: true,
    security: true,
  });

  const toggle = (key) => {
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <div className={styles["security"]}>
      <div className={styles["title"]}>
        <h5>Email Notifications</h5>
        <p>
          Control the types of emails you want Alpha Connect to send about your
          account, campaigns, and system activity.
        </p>
      </div>

      <div className={styles["content__col"]}>
        <div className={styles["toggle"]}>
          <div className={styles["toggle__content"]}>
            <h6>Campaign Performance Summaries</h6>
            <p>
              Get weekly insights about engagement, conversions, and trends.
            </p>
          </div>
          <label className={styles["toggle__box"]}>
            <input
              type="checkbox"
              checked={settings.performance}
              onChange={() => toggle("performance")}
            />
            <span></span>
          </label>
        </div>

        <div className={styles["toggle"]}>
          <div className={styles["toggle__content"]}>
            <h6>AI Optimization Updates</h6>
            <p>
              Receive notifications when Alpha AI makes major changes or
              improvements.
            </p>
          </div>
          <label className={styles["toggle__box"]}>
            <input
              type="checkbox"
              checked={settings.aiUpdates}
              onChange={() => toggle("aiUpdates")}
            />
            <span></span>
          </label>
        </div>

        <div className={styles["toggle"]}>
          <div className={styles["toggle__content"]}>
            <h6>New Lead Activity Alerts</h6>
            <p>
              Get notified when key leads hit milestones or high-intent
              triggers.
            </p>
          </div>
          <label className={styles["toggle__box"]}>
            <input
              type="checkbox"
              checked={settings.leadAlerts}
              onChange={() => toggle("leadAlerts")}
            />
            <span></span>
          </label>
        </div>

        <div className={styles["toggle"]}>
          <div className={styles["toggle__content"]}>
            <h6>Security & Login Alerts</h6>
            <p>
              Important notifications about login attempts, new device access,
              or password changes.
            </p>
          </div>
          <label className={styles["toggle__box"]}>
            <input
              type="checkbox"
              checked={settings.security}
              onChange={() => toggle("security")}
            />
            <span></span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default Notifications;
