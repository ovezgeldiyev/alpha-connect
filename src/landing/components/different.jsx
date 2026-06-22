import React from "react";
import styles from "../landing.module.scss";

const Different = () => {
  return (
    <section className={styles["different"]}>
      <div className="auto__container">
        <div className={styles["different__inner"]}>
          <div className={styles["different__inner-title"]}>
            <h2>What Makes Alpha Connect Different</h2>
            <p className="big">
              Not another email tool. A learning communication system that
              evolves with your audience.
            </p>
          </div>
          <div className={styles["different__inner-row"]}>
            <div className={styles["differentItem"]}>
              <h4>Adaptive Messaging Intelligence</h4>
              <p>
                Your message tone and structure change automatically based on
                engagement behavior.
              </p>
            </div>
            <div className={styles["differentItem"]}>
              <h4>Smart Timing Engine</h4>
              <p>
                Each email is sent at the individual’s highest-likelihood
                engagement window.
              </p>
            </div>
            <div className={styles["differentItem"]}>
              <h4>Intent-Based Automation</h4>
              <p>
                Campaigns shift direction depending on what the lead does next,
                no manual editing.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Different;
