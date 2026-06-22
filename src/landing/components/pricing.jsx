import React, { useState } from "react";
import styles from "../landing.module.scss";
import { listCheck } from "@/constants/SVG";
import { CustomButton } from "@/components/custom-button/custom-button";
import { motion } from "framer-motion";
import { pricingListMonthly, pricingListAnnual } from "@/constants/modul";

const Pricing = () => {
  const [billing, setBilling] = useState("monthly");

  const pricingList =
    billing === "monthly" ? pricingListMonthly : pricingListAnnual;

  return (
    <section className={styles["pricing"]}>
      <div className="auto__container">
        <div className={styles["pricing__inner"]}>
          <div className={styles["pricing__inner-title"]}>
            <h2>pricing for every team</h2>
            <p className="big">
              Start with core automation. Scale into full adaptive communication
              intelligence as you grow.
            </p>
          </div>

          <div className={styles["pricing__inner-tabs"]}>
            <button
              type="button"
              className={billing === "monthly" ? styles["active"] : ""}
              onClick={() => setBilling("monthly")}
            >
              Monthly
            </button>

            <button
              type="button"
              className={billing === "annual" ? styles["active"] : ""}
              onClick={() => setBilling("annual")}
            >
              Annual
            </button>
          </div>

          <motion.div
            key={billing}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className={styles["pricing__inner-row"]}
          >
            {pricingList.map((item) => (
              <PricingItem itemData={item} key={item.id} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const PricingItem = ({ itemData }) => {
  return (
    <div className={styles["pricingItem"]}>
      <div className={styles["pricingItem__top"]}>
        <div className={styles["pricingItem__title"]}>
          <h6>{itemData.plan}</h6>
          <p>{itemData.text}</p>
        </div>
        <div className={styles["pricingItem__info"]}>
          <h3>
            {itemData.price ? `${"$" + itemData.price}` : "Custom Pricing"}
            <span>/ {itemData.period}</span>
          </h3>
        </div>
        <CustomButton
          title={itemData.button}
          styleType="primary"
          onClick={() => {}}
        />
      </div>
      <ul className={styles["pricingItem__list"]}>
        {itemData.list.map((item, index) => {
          return (
            <li key={index}>
              <span>{listCheck}</span>
              <p>{item.text}</p>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Pricing;
