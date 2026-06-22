import React from "react";
import styles from "./automation.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { plusIcon } from "@/constants/SVG";
import Info from "./components/info";
import Generate from "./components/generate";
import Engine from "./components/engine";
import List from "./components/list";
import { useNavigate } from "react-router-dom";

const Automation = () => {
  const navigate = useNavigate();

  return (
    <div className={styles["auto"]}>
      <div className={styles["autoTop"]}>
        <div className={styles["autoTop__title"]}>
          <h3>Campaign Automation</h3>
          <p>Build, monitor, and optimize your multi-channel campaigns.</p>
        </div>
        <CustomButton
          title={"New Campaign"}
          styleType="primary"
          icon={plusIcon}
          iconPos="left"
          size={"xsm"}
          onClick={() => navigate("create")}
        />
      </div>
      <Info />
      <Generate />
      <List />
      <Engine />
    </div>
  );
};

export default Automation;
