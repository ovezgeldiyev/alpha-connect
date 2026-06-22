import React, { useState } from "react";
import styles from "./order-leads.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { arrowLeft, closeIcon, dotsIcon } from "@/constants/SVG";
import { TextField } from "@/components/text-field/text-field";
import { FormField } from "@/components/form-field/form-field";
import { orderHistoryList } from "@/constants/modul";
import classNames from "classnames";
import { Dropdown } from "@/components/dropdown/dropdown";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const OrderLeads = () => {
  const navigate = useNavigate();

  return (
    <div className="layout big">
      <div className="layout__back">
        <CustomButton
          title={"Back"}
          styleType="back"
          icon={arrowLeft}
          iconPos="left"
          onClick={() => navigate("/app/data")}
        />
      </div>
      <div className="layout__inner">
        <div className={styles["order"]}>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            exit={{ opacity: 0, y: 10 }}
            className={styles["orderMain"]}
          >
            <div className={styles["leads"]}>
              <div className={styles["leads__title"]}>
                <h3 className="sm">Order Leads</h3>
                <p>
                  Purchase verified, ready-to-use lead data tailored to your
                  project’s target audience.
                </p>
              </div>
              <div className={styles["leadsKey"]}>
                <div className={styles["leadsKey__title"]}>
                  <h6>Target Keywords</h6>
                  <p>
                    Add key terms that describe your ideal leads. These can
                    include industries, roles, services, location, or intent
                    signals
                  </p>
                </div>
                <div className={styles["leadsKey__input"]}>
                  <FormField
                    type="text"
                    placeholder={"Eg: SaaS, digital growth, AI marketing"}
                  />
                </div>
                <div className={styles["leadsKey__tags"]}>
                  <div className={styles["leadsKey__tag"]}>
                    <p>Email automation</p>
                    <button type="button"> {closeIcon} </button>
                  </div>
                  <div className={styles["leadsKey__tag"]}>
                    <p>AI marketing</p>
                    <button type="button"> {closeIcon} </button>
                  </div>
                  <div className={styles["leadsKey__tag"]}>
                    <p>Customer engagement </p>
                    <button type="button"> {closeIcon} </button>
                  </div>
                  <div className={styles["leadsKey__tag"]}>
                    <p>Lead generation </p>
                    <button type="button"> {closeIcon} </button>
                  </div>
                  <div className={styles["leadsKey__tag"]}>
                    <p>Campaign optimization </p>
                    <button type="button"> {closeIcon} </button>
                  </div>
                </div>
              </div>
              <div className={styles["leads__input"]}>
                <TextField
                  label={"Target Description"}
                  row={7}
                  placeholder="Briefly describe what this project is about…"
                  type="text"
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
              <div className={styles["leads__input"]}>
                <FormField
                  type="number"
                  label={"Number of Leads"}
                  placeholder={"Min: 100 - Max: 10,000"}
                  min={100}
                  max={10000}
                />
                <p>
                  <i>Pricing is calculated per lead</i>
                </p>
              </div>
            </div>
            <div className={styles["history"]}>
              <div className={styles["history__title"]}>
                <h5>Order History</h5>
                <p>
                  Review your previous lead requests and reorder them instantly.
                </p>
              </div>
              <div className={styles["table__wrapper"]}>
                <table className={styles["table"]}>
                  <thead>
                    <tr>
                      <th>Order ID</th>
                      <th>Date Ordered</th>
                      <th>Amount</th>
                      <th>status</th>
                      <th>ACTIONS</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orderHistoryList.map((item, index) => {
                      return <TableRow itemData={item} key={index} />;
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            exit={{ opacity: 0, y: 10 }}
            className={styles["orderSummary"]}
          >
            <div className={styles["orderSummary__title"]}>
              <h5>Order Summary</h5>
            </div>
            <div className={styles["orderSummary__col"]}>
              <div className={styles["orderSummary__row"]}>
                <p>Target Keywords</p>
                <p>20</p>
              </div>
              <div className={styles["orderSummary__row"]}>
                <p>Number of Leads Requested</p>
                <p>5,000</p>
              </div>
              <div className={styles["orderSummary__total"]}>
                <p>Estimated Cost</p>
                <h5>$3,500.00</h5>
              </div>
            </div>
            <CustomButton
              title={"Process Order"}
              styleType="primary"
              onClick={() => navigate("/app/data/order-status")}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};
const TableRow = ({ itemData }) => {
  const [active, setActive] = useState(false);
  return (
    <tr>
      <td>
        {" "}
        <h6>order id</h6> {itemData.orderId}
      </td>
      <td>
        <h6>date ordered</h6> {itemData.date}
      </td>
      <td>
        <h6>Amount</h6> {itemData.amount}
      </td>
      <td>
        <div
          className={classNames(
            styles["table__status"],
            styles[itemData.status],
          )}
        >
          <span></span> {itemData.status}
        </div>
      </td>
      <td>
        <div className={styles["table__actions"]}>
          <CustomButton
            title="Reorder"
            styleType="secondary"
            onClick={() => navigate("order-leads")}
          />
          <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
            <div className={styles["dots__item"]}>Edit Focus</div>
            <div className={styles["dots__item"]}>Delete Focus</div>
          </Dropdown>
        </div>
      </td>
    </tr>
  );
};
export default OrderLeads;
