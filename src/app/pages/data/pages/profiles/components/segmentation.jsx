import React from "react";
import styles from "../profiles.module.scss";
import { starGrad } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { TraitsList } from "@/constants/modul";
import AudienceChart from "@/components/charts/audience-chart";

const Segmentation = () => {
  return (
    <div className={styles["segment"]}>
      <div className={styles["segment__title"]}>
        <h5>AI-Powered Segmentation</h5>
        <p>
          Automatically segment your audience using behavioral, emotional, and
          demographic data. Alpha AI clusters profiles to enhance targeting
          precision.
        </p>
      </div>
      <div className={styles["segment__row"]}>
        <div className={styles["segmentChart"]}>
          <div className={styles["segmentChart__title"]}>
            <h6>Audience Overview</h6>
          </div>
          <div className={styles["segmentChart__row"]}>
            <div className={styles["segmentChart__circle"]}>
              <AudienceChart />
              <div className={styles["segmentChart__info"]}>
                <p>Total Channel</p>
                <h4 className="sm">100%</h4>
              </div>
            </div>
            <div className={styles["segmentChart__col"]}>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#1DC267" }}></span>
                <p>
                  Dormant
                  <b>28%</b>
                </p>
              </div>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#F58C54" }}></span>
                <p>
                  Loyal
                  <b>15%</b>
                </p>
              </div>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#865AE0" }}></span>
                <p>
                  Engaged
                  <b>35%</b>
                </p>
              </div>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#2285E2" }}></span>
                <p>
                  New Leads
                  <b>22%</b>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={styles["segmentContent"]}>
          <div className={styles["segmentContent__title"]}>
            <h6>Top Psychological Traits</h6>
          </div>
          <div className={styles["segmentContent__col"]}>
            {TraitsList.map((item, index) => {
              return <SegmentItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
      <div className={styles["buy"]}>
        <div className={styles["buy__top"]}>
          <div className={styles["buy__title"]}>
            {starGrad}
            <CustomButton
              title="AI Suggestion"
              styleType="grad"
              onClick={() => {}}
            />
          </div>
          <p>
            Your top audience values emotional connection and shared experiences
            more than discounts.
          </p>
        </div>
        <CustomButton
          title="View Details"
          styleType="back"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};
const SegmentItem = ({ itemData }) => {
  return (
    <div className={styles["segmentItem"]}>
      <div className={styles["segmentItem__title"]}>
        <h6 className="sm">{itemData.title}</h6>
        <p className="sm">{itemData.text}</p>
      </div>
      <div className={styles["segmentItem__col"]}>
        <p className="sm">Confidence</p>
        <h6 className="sm">{itemData.confidence}%</h6>
      </div>
    </div>
  );
};
export default Segmentation;
