import React, { useState } from "react";
import styles from "../create.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import {
  detailInfo,
  messageList,
  performanceOverview,
} from "@/constants/modul";
import { Dropdown } from "@/components/dropdown/dropdown";
import { dotsIcon } from "@/constants/SVG";
import classNames from "classnames";
import { motion } from "framer-motion";

const CampaignDetail = () => {
  const [active, setActive] = useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      exit={{ opacity: 0, y: 10 }}
      className={styles["create"]}
    >
      <div className={styles["createTop"]}>
        <div className={styles["createTop__title"]}>
          <h3 className="sm">Warm Lead Nurture</h3>
          <p>Overview and performance insights for this campaign</p>
        </div>
        <div className={styles["createTop__buttons"]}>
          <CustomButton title={"Edit"} styleType="back" />
          <CustomButton title={"Pause"} size={"xsm"} styleType="dark" />
          <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
            <div className={styles["dots__item"]}>Edit Focus</div>
            <div className={styles["dots__item"]}>Delete Focus</div>
          </Dropdown>
        </div>
      </div>
      <div className={styles["createInfo"]}>
        <div className={styles["info"]}>
          {detailInfo.map((item, index) => {
            return <InfoItem itemData={item} key={index} />;
          })}
        </div>
      </div>
      <div className={styles["overview"]}>
        <div className={styles["overview__title"]}>
          <h5>Performance Overview</h5>
        </div>
        <div className={styles["info"]}>
          {performanceOverview.map((item, index) => {
            return <InfoItem itemData={item} key={index} />;
          })}
        </div>
      </div>

      <div className={styles["message"]}>
        <div className={styles["message__title"]}>
          <h5>Message Sequence</h5>
        </div>
        <div className={styles["message__col"]}>
          {messageList.map((item, index) => {
            return <MessageItem itemData={item} key={index} />;
          })}
        </div>
      </div>
      <div className={styles["detail"]}></div>
    </motion.div>
  );
};
const MessageItem = ({ itemData }) => {
  return (
    <div className={styles["messageItem"]}>
      <h6>{itemData.title}</h6>
      <p>
        Open Rate: <b>{itemData.rate}%</b>{" "}
      </p>
    </div>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["infoItem"]}>
      <p className="sm">{itemData.title}</p>

      {itemData.status ? (
        ""
      ) : (
        <h6 className="sm">
          {itemData.text}{" "}
          {itemData.explorers && <span>{itemData.explorers}</span>}{" "}
        </h6>
      )}
      {itemData.status && (
        <div
          className={classNames(
            styles["infoItem__status"],
            styles[itemData.status],
          )}
        >
          <span></span> {itemData.status}
        </div>
      )}
    </div>
  );
};
export default CampaignDetail;
