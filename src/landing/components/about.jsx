import React from "react";
import styles from "../landing.module.scss";
import robot from "@/assets/images/landing/robot.svg";
import image from "@/assets/images/landing/about.webp";

const About = () => {
  return (
    <section className={styles["about"]}>
      <div className="auto__container">
        <div className={styles["about__inner"]}>
          <div className={styles["about__inner-content"]}>
            <div className={styles["aboutTag"]}>
              <span>
                <img src={robot} alt="robot" />
              </span>
              <div className={styles["aboutTag__inner"]}>
                <h6>Powered by Alpha AI</h6>
              </div>
            </div>
            <h2>The Adaptive Messaging Intelligence Layer</h2>
            <p className="big">
              Alpha Connect continuously learns from each interaction, adjusting
              tone, timing, and message sequences in real time to match the
              individual on the receiving end.
            </p>
          </div>
          <div className={styles["about__inner-image"]}>
            <img src={image} alt="image" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
