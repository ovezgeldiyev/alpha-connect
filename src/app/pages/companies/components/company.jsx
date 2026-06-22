import React, { useState } from "react";
import styles from "../companies.module.scss";
import { companyProjectList } from "@/constants/modul";
import { Dropdown } from "@/components/dropdown/dropdown";
import { SearchField } from "@/components/search-field/search-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import { dotsIcon, linkIcon, plusIcon } from "@/constants/SVG";
import classNames from "classnames";

const Company = ({ onCreate }) => {
  return (
    <div className={styles["project"]}>
      <div className={styles["project__title"]}>
        <h3>Companies</h3>
      </div>
      <div className={styles["projectTop"]}>
        <div className={styles["projectTop__search"]}>
          <SearchField placeholder={"Search for projects"} />
        </div>
        <CustomButton
          title="New Company"
          styleType="primary"
          size="xsm"
          icon={plusIcon}
          iconPos="left"
          onClick={onCreate}
        />
      </div>
      <div className={styles["project__row"]}>
        {companyProjectList.map((item) => (
          <CompanyItem itemData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};
const CompanyItem = ({ itemData }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={styles["projectItem"]}>
      <div className={styles["projectItem__top"]}>
        <div className={styles["projectItem__profile"]}>
          <span>
            <img src={itemData.avatar} alt="avatar" />
          </span>
          <h6 className="sm">{itemData.name}</h6>
        </div>
        <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
          <div className={styles["dots__item"]}>Edit Focus</div>
          <div className={styles["dots__item"]}>Delete Focus</div>
        </Dropdown>
      </div>
      <div className={styles["projectItem__tags"]}>
        {itemData.list.map((item, index) => {
          return <span key={index}>{item.text}</span>;
        })}
      </div>
      <div className={styles["projectItem__foot"]}>
        <p className="sm">Project: {itemData.projects}</p>
        <div
          className={classNames(
            styles["projectItem__status"],
            styles[itemData.status],
          )}
        >
          {linkIcon}
          {itemData.status == "disconnected" && "Not Connected"}
          {itemData.status == "connected" && "Connected"}

        </div>
      </div>
    </div>
  );
};
export default Company;
