import React from "react";
import styles from "../landing.module.scss";
import { resultsList } from "@/constants/modul";
import avatar from "@/assets/images/landing/avatar.webp";

const Results = () => {
  return (
    <section className={styles["results"]}>
      <div className="auto__container">
        <div className={styles["results__inner"]}>
          <div className={styles["results__inner-title"]}>
            <h2>Real Results. Real Engagement.</h2>
            <p className="big">
              Teams using Alpha Connect see measurable growth in
              relationship-driven communication outcomes.
            </p>
          </div>
          <div className={styles["results__inner-row"]}>
            {resultsList.map((item, index) => {
              return <ResultsItem itemData={item} key={index} />;
            })}
          </div>
          <div className={styles["resultsMain"]}>
            <div className={styles["resultsMain__profile"]}>
              <div className={styles["resultsMain__avatar"]}>
                <img src={avatar} alt="avatar" />
              </div>
              <div className={styles["resultsMain__name"]}>
                <h6>Sarah D.</h6>
                <p>Growth Marketing Lead at RevSync</p>
              </div>
            </div>
            <div className={styles["resultsMain__content"]}>
              <h4>
                “Alpha Connect completely changed the way we handle outreach. Before, our emails felt generic and inconsistent. Now, every message sounds like it was written by someone who truly understands our clients.”
              </h4>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
const ResultsItem = ({ itemData }) => {
  return (
    <div className={styles["resultsItem"]}>
      <div className={styles["resultsItem__top"]}>
        <h3>{itemData.number}</h3>
        <h6>{itemData.title}</h6>
      </div>
      <p className="sm">{itemData.text}</p>
    </div>
  );
};
export default Results;
