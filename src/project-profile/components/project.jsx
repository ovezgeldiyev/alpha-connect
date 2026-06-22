import React, { useState } from "react";
import styles from "../project-profile.module.scss";
import { projectList } from "@/constants/modul";
import { Dropdown } from "@/components/dropdown/dropdown";
import { SearchField } from "@/components/search-field/search-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import { buildingIcon, dotsIcon, plusIcon } from "@/constants/SVG";
import folders from "@/assets/images/icons/folders.svg";
import classNames from "classnames";

const Project = ({ onCreate }) => {
  return (
    <div className={styles["project"]}>
      <div className={styles["project__title"]}>
        <h3 className="sm">Select a Project</h3>
        <p className="big">
          Projects help you keep leads, sequences, and settings separate for
          each clients or workspace
        </p>
      </div>
      <div className={styles["projectTop"]}>
        <div className={styles["projectTop__search"]}>
          <SearchField placeholder={"Search for projects"} />
        </div>
        <CustomButton
          title="New Project"
          styleType="primary"
          size="xsm"
          icon={plusIcon}
          iconPos="left"
          onClick={onCreate}
        />
      </div>
      <div className={styles["project__row"]}>
        {projectList.map((item) => (
          <ProjectItem itemData={item} key={item.id} />
        ))}
      </div>
      <div className={styles["project__foot"]}>
        <div className={styles["project__foot-side"]}>
          <span>
            <img src={folders} alt="folders" />
          </span>
          <p className="big">Working on a project for a new client?</p>
        </div>
        <CustomButton
          title="Create New Project"
          styleType="primary"
          size="sm"
          onClick={onCreate}
        />
      </div>
    </div>
  );
};
const ProjectItem = ({ itemData }) => {
  const [active, setActive] = useState(false);

  return (
    <div className={styles["projectItem"]}>
      <div className={styles["projectItem__top"]}>
        <h6 className="sm">{itemData.title}</h6>
        <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
          <div className={styles["dots__item"]}>Edit Focus</div>
          <div className={styles["dots__item"]}>Delete Focus</div>
        </Dropdown>
      </div>
      <div className={styles["projectItem__name"]}>
        {buildingIcon}
        <p>{itemData.name}</p>
      </div>
      <div className={styles["projectItem__tags"]}>
        {itemData.list.map((item, index) => {
          return <span key={index}>{item.text}</span>;
        })}
      </div>
      <div className={styles["projectItem__foot"]}>
        <div
          className={classNames(
            styles["projectItem__status"],
            styles[itemData.status],
          )}
        >
          <span></span>
          {itemData.status}
        </div>
        <p className="sm">Last Updated: {itemData.lastUpdated}</p>
      </div>
    </div>
  );
};
export default Project;
