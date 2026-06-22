import React from "react";
import styles from "../landing.module.scss";
import { featuresList } from "@/constants/modul";

const Features = () => {
  return (
    <section className={styles["features"]}>
      <div className="auto__container">
        <div className={styles["features__inner"]}>
          <div className={styles["features__inner-title"]}>
            <h2>Powerful features for adaptive communication</h2>
            <p className="big">
              Every part of the system works together to understand your
              audience and respond to them intelligently.
            </p>
          </div>
          <div className={styles["features__inner-row"]}>
            {featuresList.map((item, index) => {
              return <FeaturesItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const FeaturesItem = ({ itemData }) => {
  return (
    <div className={styles["featuresItem"]}>
      <div className={styles["featuresItem__icon"]}>{itemData.icon}</div>
      <h4>{itemData.title}</h4>
      <p>{itemData.text}</p>
    </div>
  );
};
export default Features;
