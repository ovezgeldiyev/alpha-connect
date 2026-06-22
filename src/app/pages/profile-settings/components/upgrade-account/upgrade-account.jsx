import React, { useState } from "react";
import styles from "./upgrade-account.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { starBig } from "@/constants/SVG";
import classNames from "classnames";

const plans = [
  { id: "starter", name: "Starter", price: 39 },
  { id: "scale", name: "Scale", price: 399 },
  { id: "growth", name: "Growth", price: 99 },
  { id: "enterprise", name: "Enterprise", price: 899 },
];

const UpgradeAccount = ({ setModal }) => {
  const [selectedPlan, setSelectedPlan] = useState("scale");
  const [showAllPlans, setShowAllPlans] = useState(false);

  const visiblePlans = showAllPlans ? plans : plans.slice(0, 2);
  const activePlan = plans.find((p) => p.id === selectedPlan);

  return (
    <div className={styles["upgrade"]}>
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
      </div>

      <div className={styles["list"]}>
        <h6>Change Plan</h6>

        <div className={styles["list__col"]}>
          {visiblePlans.map((plan) => (
            <div
              key={plan.id}
              className={classNames(styles["listItem"], {
                [styles["active"]]: selectedPlan === plan.id,
              })}
              onClick={() => setSelectedPlan(plan.id)}
            >
              <div className={styles["listItem__check"]}>
                <span></span>
                <p>{plan.name}</p>
              </div>

              <div className={styles["listItem__price"]}>
                <p>
                  <b>${plan.price}</b> / month
                </p>
              </div>
            </div>
          ))}
        </div>

        <button type="button" onClick={() => setShowAllPlans((prev) => !prev)}>
          {showAllPlans ? "Show less" : "View all plans"}
        </button>
      </div>

      <div className={styles["charge"]}>
        <div className={styles["charge__row"]}>
          <p>Charged today</p>
          <h6>${activePlan.price}</h6>
        </div>

        <div className={styles["charge__info"]}>
          <p>
            Pay with card ending in <span>****************</span> 2906
          </p>
        </div>
      </div>

      <div className={styles["upgrade__foot"]}>
        <CustomButton
          title="Cancel"
          styleType="secondary"
          size="sm"
          onClick={() => setModal(null)}
        />
        <CustomButton
          title="Confirm Upgrade"
          styleType="primary"
          size="sm"
          onClick={() => setModal("success")}
        />
      </div>

      <div className={styles["upgrade__note"]}>
        <p className="sm">
          You will be charged only for the difference between your current plan
          and the new plan for this billing cycle.
        </p>
      </div>
    </div>
  );
};

export default UpgradeAccount;
