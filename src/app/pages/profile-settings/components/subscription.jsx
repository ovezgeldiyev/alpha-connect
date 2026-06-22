import React from "react";
import styles from "../profile-settings.module.scss";
import { cardIcon2, starBig } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { usageSummaryList } from "@/constants/modul";

const Subscription = ({ setModal }) => {
  return (
    <div className={styles["subs"]}>
      <div className={styles["title"]}>
        <h5>Billing & Subscription</h5>
        <p>
          View your current plan, usage limits, and billing history.
          Subscription changes can be made on the billing page.
        </p>
      </div>
      <div className={styles["plan"]}>
        <div className={styles["planProfile"]}>
          <div className={styles["planProfile__icon"]}>{starBig}</div>
          <div className={styles["planProfile__content"]}>
            <p>
              <b>Growth</b>
            </p>
            <p>-</p>
            <p>Current Plan</p>
          </div>
        </div>
        <div className={styles["plan__action"]}>
          <button
            type="button"
            className={styles["plan__cancel"]}
            onClick={() => setModal("cancel")}
          >
            Cancel Subscription
          </button>
          <CustomButton
            title="Upgrade Plan"
            styleType="dark"
            size={"sm"}
            onClick={() => setModal("upgrade")}
          />
        </div>
      </div>
      <div className={styles["subsContent"]}>
        <div className={styles["subsContent__title"]}>
          <h6>Payment Method</h6>
        </div>
        <div className={styles["subsContent__row"]}>
          {usageSummaryList.map((item, index) => {
            return <InfoItem itemData={item} key={index} />;
          })}
        </div>
      </div>
      <div className={styles["subsContent"]}>
        <div className={styles["subsContent__title"]}>
          <h6>Payment Method</h6>
        </div>
        <div className={styles["subsContent__payment"]}>
          <div className={styles["subsContent__info"]}>
            {cardIcon2}
            <p>
              {" "}
              <span>************</span> 4312
            </p>
          </div>
          <CustomButton
            title="Update Payment"
            styleType="back"
            size={"sm"}
            onClick={() => setModal("update")}
          />
        </div>
      </div>
    </div>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["subsItem"]}>
      <p>{itemData.title}</p>
      <h5>{itemData.number}</h5>
    </div>
  );
};
export default Subscription;
