import React from "react";
import styles from "../performance-monitor.module.scss";
import { starGrad } from "@/constants/SVG";
import { feedList } from "@/constants/modul";

const Feed = () => {
  return (
    <div className={styles["feed"]}>
      <div className={styles["feed__title"]}>
        <h5>AI Optimization Feed</h5>
      </div>
      <div className={styles["feed__col"]}>
        {feedList.map((item, index) => {
          return <FeedItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const FeedItem = ({ itemData }) => {
  return (
    <div className={styles["feedItem"]}>
      <div className={styles["feedItem__title"]}>
        {starGrad}
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <div className={styles["feedItem__content"]}>
        <p className="sm">{itemData.text}</p>
      </div>
    </div>
  );
};
export default Feed;
