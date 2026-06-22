import React from "react";
import styles from "../landing.module.scss";
import { toolsList } from "@/constants/modul";

const Tools = () => {
  return (
    <section className={styles["tools"]}>
      <div className="auto__container">
        <div className={styles["tools__inner"]}>
          <div className={styles["tools__inner-title"]}>
            <h2>Connect Alpha Connect to the tools you already use</h2>
            <p className="big">
              Your data stays where it lives. Alpha Connect simply syncs,
              listens, adapts, and keeps everything up-to-date automatically.
            </p>
          </div>
          <div className={styles["tools__inner-row"]}>
            {toolsList.map((item, index) => {
              return <ToolsItem itemData={item} key={index} />;
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
const ToolsItem = ({ itemData }) => {
  return (
    <div className={styles["toolsItem"]}>
        <img src={itemData.logo} alt="logo" />
    </div>
  );
};
export default Tools;
