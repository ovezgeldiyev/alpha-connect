import React from "react";
import styles from "../landing.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const Join = () => {
  const navigate = useNavigate();
  return (
    <section className={styles["join"]}>
      <div className="auto__container">
        <div className={styles["join__inner"]}>
          <h2>Ready to create email that feels personal at scale?</h2>
          <div className={styles["join__inner-buttons"]}>
            <CustomButton
              title="Start for Free"
              styleType="primary"
              onClick={() => navigate("/auth/")}
            />
            <p>No credit card required. Cancel anytime.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Join;
