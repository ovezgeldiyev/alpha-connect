import React from "react";
import styles from "./performance-monitor.module.scss";
import Info from "./components/info";
import Overview from "./components/overview";
import Feed from "./components/feed";
import Predict from "./components/predict";
import Report from "./components/report";

const PerformanceMonitor = () => {
  return (
    <div className={styles["perform"]}>
      <div className={styles["perform__title"]}>
        <h3>Performance Monitor</h3>
        <p>
          Track overall campaign performance, audience engagement, and system
          efficiency.
        </p>
      </div>
      <Info />
      <Overview />
      <Feed />
      <Predict />
      <Report />
    </div>
  );
};

export default PerformanceMonitor;
