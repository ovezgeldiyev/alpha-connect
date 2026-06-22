import React from "react";
import styles from "../landing.module.scss";
import { arrowRight } from "@/constants/SVG";
import chart from "@/assets/images/landing/hero.webp";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className={styles["hero"]}>
      <div className="auto__container">
        <div className={styles["hero__inner"]}>
          <div className={styles["hero__inner-title"]}>
            <div className={styles["hero__inner-tag"]}>
              <h6>Powered by Adaptive Intelligence</h6>
            </div>
            <h1>Email automation that adapts to people.</h1>
            <p className="big">
              Alpha Connect monitors behavior, intent signals, and engagement
              patterns to send the right message at the right moment
              automatically.
            </p>
            <CustomButton
              title="Start for Free"
              styleType="primary"
              onClick={() => navigate("/auth/")}
            />
          </div>
          <div className={styles["hero__inner-row"]}>
            <div className={styles["heroTag"]}>Lead Enters</div>
            <span>{arrowRight}</span>
            <div className={styles["heroTag"]}>AI Behavior Analysis</div>
            <span>{arrowRight}</span>
            <div className={styles["heroTag"]}>Adaptive Email Sent</div>
            <span>{arrowRight}</span>
            <div className={styles["heroTag"]}>Engagement Feedback</div>
          </div>
          <div className={styles["hero__inner-image"]}>
            <img src={chart} alt="chart" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
