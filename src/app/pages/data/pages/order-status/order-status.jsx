import React, { useState } from "react";
import styles from "./order-status.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import {
  alertCircle,
  arrowLeft,
  checkCircle,
  loadBig,
  waitCircle,
  waitCircle2,
} from "@/constants/SVG";
import classNames from "classnames";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const OrderStatus = () => {
  const [status, setStatus] = useState("waiting"); // waiting | received | completed | error
  const [expanded, setExpanded] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="layout">
      <div className="layout__back">
        <CustomButton
          title="Back"
          styleType="back"
          icon={arrowLeft}
          iconPos="left"
          onClick={() => navigate("/app/data/order-leads")}
        />
      </div>

      <div className="layout__inner">
        <motion.div     initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      exit={{ opacity: 0, y: 10 }} className={styles["stat"]}>
          <div className={styles["statTop"]}>
            <div className={styles["statTop__row"]}>
              <h3 className="sm">Order Status</h3>

              {status === "waiting" && (
                <div
                  className={classNames(
                    styles["stat__status"],
                    styles["waiting"],
                  )}
                >
                  {alertCircle}
                  Waiting for Payment
                </div>
              )}

              {status === "received" && (
                <div
                  className={classNames(
                    styles["stat__status"],
                    styles["received"],
                  )}
                >
                  {loadBig}
                  Payment Received
                </div>
              )}

              {status === "completed" && (
                <div
                  className={classNames(
                    styles["stat__status"],
                    styles["completed"],
                  )}
                >
                  {checkCircle}
                  Order Completed
                </div>
              )}

              {status === "error" && (
                <div
                  className={classNames(
                    styles["stat__status"],
                    styles["error"],
                  )}
                >
                  {alertCircle}
                  Something Went Wrong
                </div>
              )}
            </div>
            {status === "waiting" && (
              <p>
                We’ve received our lead request and sent an invoice to your
                email. Please complete payment so we can begin processing your
                order.
              </p>
            )}
            {status === "received" && (
              <p>
                Your payment was successful. We’re currently sourcing,
                verifying, and preparing your leads based on your request.
                Estimated delivery: 24 - 48 hours.
              </p>
            )}
            {status === "completed" && (
              <p>
                Your leads are ready and have been successfully added to your
                project.
              </p>
            )}
            {status === "error" && (
              <p>
                We encounter an issue while processing our order. Please review
                the details below and try again
              </p>
            )}
          </div>

          <div className={styles["details"]}>
            <div className={styles["details__title"]}>
              <h6>Order Details</h6>
            </div>

            <div className={styles["detailsContent"]}>
              <div className={styles["detailsContent__tags"]}>
                <span>Email automation</span>
                <span>AI marketing</span>
                <span>Customer engagement</span>
                <span>Lead generation</span>
                <span>Campaign optimization</span>
              </div>

              <div className={styles["detailsContent__title"]}>
                <h6 className="sm">Target Description</h6>
                <p>
                  <span className={expanded ? styles["active"] : undefined}>
                    Independent insurance agents based in California who sells
                    actively annuity products and is looking for tools to
                    improve lead conversation Independent insurance agents based
                    in California who sells actively annuity products and is
                    looking for tools to improve lead conversation
                  </span>

                  {!expanded && (
                    <button type="button" onClick={() => setExpanded(true)}>
                      View more
                    </button>
                  )}
                </p>
              </div>
              <div className={styles["detailsCol"]}>
                <div className={styles["detailsCol__row"]}>
                  <p>Order ID</p> <p>#LC-20481</p>
                </div>
                <div className={styles["detailsCol__row"]}>
                  <p>Requested Amount</p> <p>2,500 leads</p>
                </div>
                <div className={styles["detailsCol__row"]}>
                  <p>Submitted On</p> <p>Jan 18, 2026 · 10:42 AM</p>
                </div>
                <div className={styles["detailsCol__row"]}>
                  <p>Total Cost</p> <p>$3,500.00</p>
                </div>
              </div>
            </div>
          </div>

          {status !== "error" && (
            <div className={styles["progress"]}>
              <div className={styles["progress__row"]}>
                <div
                  className={classNames(
                    styles["progressItem"],
                    styles["active"],
                  )}
                >
                  <div className={styles["progressItem__main"]}>
                    {checkCircle}
                    <p>Submitted</p>
                  </div>
                  <span />
                </div>

                <div
                  className={classNames(
                    styles["progressItem"],
                    (status === "received" || status === "completed") &&
                      styles["active"],
                  )}
                >
                  <div className={styles["progressItem__main"]}>
                    {status === "received" || status === "completed"
                      ? checkCircle
                      : waitCircle}
                    <p>Payment</p>
                  </div>
                  <span />
                </div>

                <div
                  className={classNames(
                    styles["progressItem"],
                    status === "completed" && styles["active"],
                  )}
                >
                  <div className={styles["progressItem__main"]}>
                    {status === "completed" ? checkCircle : waitCircle}
                    <p>Processing</p>
                  </div>
                  <span />
                </div>

                <div
                  className={classNames(
                    styles["progressItem"],
                    status === "completed" && styles["active"],
                  )}
                >
                  <div className={styles["progressItem__main"]}>
                    {status === "completed" ? checkCircle : waitCircle2}
                    <p>Completed</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {status === "error" && (
            <div className={styles["errorMessage"]}>
              {alertCircle}
              <div className={styles["errorMessage__content"]}>
                <h6 className="sm">Payment could not be confirmed</h6>
                <p className="sm">No charges were made.</p>
              </div>
            </div>
          )}

          <div className={styles["statFoot"]}>
            <div className={styles["statFoot__cancel"]}>
              {(status === "waiting" ||
                status === "received" ||
                status === "error") && (
                <button
                  type="button"
                  onClick={() => navigate("/app/data/order-leads")}
                >
                  Cancel Order
                </button>
              )}
            </div>

            <div className={styles["statFoot__buttons"]}>
              {(status === "waiting" || status === "error") && (
                <CustomButton
                  title="Resend Invoice"
                  styleType="secondary"
                  size="sm"
                />
              )}

              <CustomButton
                title="View Order History"
                styleType="dark"
                size="sm"
                onClick={() => navigate("/app/data/order-leads")}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderStatus;
