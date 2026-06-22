import React from "react";
import styles from "./profiles.module.scss";
import Import from "./components/import";
import Setup from "./components/setup";
import Product from "./components/product";
import Segmentation from "./components/segmentation";

const Profiles = () => {
  return (
    <div className={styles["data"]}>
      <div className={styles["data__title"]}>
        <h3>Data & Profiles</h3>
        <p>Manage your contact data, company assets, and product profiles.</p>
      </div>
      <Import />
      <Setup />
      <Product />
      <Segmentation />
    </div>
  );
};

export default Profiles;
