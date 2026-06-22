import React, { useState } from "react";
import styles from "../dashboard.module.scss";
import { dashAttentionList, dashTableList } from "@/constants/modul";
import classNames from "classnames";
import { alertIcon } from "@/constants/SVG";
import { Modal } from "@/components/modal/modal";
import { AnimatePresence } from "framer-motion";
import Report from "./report";
import DashChart from "@/components/charts/dash-chart";

const Overview = () => {
  const [modal, setModal] = useState(null);
  return (
    <>
      <div className={styles["overview"]}>
        <div className={styles["overview__title"]}>
          <h5>Automation Overview</h5>
          <p>
            Track active workflows, pending triggers, and real-time performance
            metrics.
          </p>
        </div>
        <div className={styles["overview__row"]}>
          <div className={styles["overviewCol"]}>
            <div className={styles["overviewCol__title"]}>
              <h6>Active Automations</h6>
            </div>
            <div className={styles["table__wrapper"]}>
              <table className={styles["table"]}>
                <thead>
                  <tr>
                    <th>AUTOMATION NAME</th>
                    <th>TYPE</th>
                    <th>sUCCESS RATE</th>
                    <th>status</th>
                  </tr>
                </thead>
                <tbody>
                  {dashTableList.map((item, index) => {
                    return <TableRow itemData={item} key={index} />;
                  })}
                </tbody>
              </table>
            </div>
          </div>
          <div className={styles["overviewCol"]}>
            <div className={styles["overviewCol__top"]}>
              <h6>Real Time Performance</h6>
              <div className={styles["labels"]}>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#13AE6B" }}></span>
                  Sent
                </div>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#E26725" }}></span>
                  Open
                </div>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#2285E2" }}></span>
                  Reply
                </div>
              </div>
            </div>
            <div className={styles["chart"]}>
             <DashChart />
            </div>
          </div>
        </div>
        <div className={styles["overviewMain"]}>
          <div className={styles["overviewMain__title"]}>
            <span>{alertIcon}</span>
            <h6>Attention Required</h6>
          </div>
          <div className={styles["overviewMain__col"]}>
            {dashAttentionList.map((item, index) => {
              return (
                <OverviewItem
                  itemData={item}
                  key={index}
                  onView={() => setModal("report")}
                />
              );
            })}
          </div>
        </div>
      </div>
      <AnimatePresence>
        {modal === "report" && (
          <Modal setModal={setModal} title={"Report"}>
            <Report setModal={setModal} />
          </Modal>
        )}
      </AnimatePresence>
    </>
  );
};
const TableRow = ({ itemData }) => {
  return (
    <tr>
      <td>{itemData.name}</td>
      <td>
        <h6>Type</h6> {itemData.type}
      </td>
      <td>
        <h6>Success Rate</h6>
        {itemData.rate}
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
    </tr>
  );
};
const OverviewItem = ({ itemData, onView }) => {
  return (
    <div className={styles["overviewItem"]}>
      <div className={styles["overviewItem__main"]}>
        <div className={styles["overviewItem__title"]}>
          <h6>{itemData.title}</h6>
          <span className={styles["overviewItem__tag"]}>{itemData.tag}</span>
        </div>
        <div className={styles["overviewItem__text"]}>
          <p>{itemData.text}</p>
        </div>
      </div>

      <div className={styles["overviewItem__action"]}>
        <div
          className={classNames(
            styles["overviewItem__status"],
            styles[itemData.status],
          )}
        >
          <span></span> {itemData.status}
        </div>
        <button type="button" onClick={onView}>
          View Details
        </button>
      </div>
    </div>
  );
};
export default Overview;
