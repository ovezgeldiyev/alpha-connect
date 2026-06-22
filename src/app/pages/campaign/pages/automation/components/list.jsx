import React, { useState } from "react";
import styles from "../automation.module.scss";
import { campaignList } from "@/constants/modul";
import { Dropdown } from "@/components/dropdown/dropdown";
import { dotsIcon } from "@/constants/SVG";
import classNames from "classnames";
import { CustomButton } from "@/components/custom-button/custom-button";
import { useNavigate } from "react-router-dom";

const List = () => {
  const [activeTab, setActiveTab] = useState("active");

  const filteredList = campaignList.filter((item) => item.status === activeTab);
  const counts = campaignList.reduce(
    (acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1;
      return acc;
    },
    {
      active: 0,
      paused: 0,
      draft: 0,
      completed: 0,
    },
  );
  return (
    <div className={styles["list"]}>
      <div className={styles["list__title"]}>
        <h5>Campaign List</h5>
      </div>

      <div className={styles["list__tabs"]}>
        <button
          type="button"
          className={activeTab === "active" ? styles["active"] : undefined}
          onClick={() => setActiveTab("active")}
        >
          Active <span>{counts.active}</span>
        </button>

        <button
          type="button"
          className={activeTab === "paused" ? styles["active"] : undefined}
          onClick={() => setActiveTab("paused")}
        >
          Paused <span>{counts.paused}</span>
        </button>

        <button
          type="button"
          className={activeTab === "draft" ? styles["active"] : undefined}
          onClick={() => setActiveTab("draft")}
        >
          Draft <span>{counts.draft}</span>
        </button>

        <button
          type="button"
          className={activeTab === "completed" ? styles["active"] : undefined}
          onClick={() => setActiveTab("completed")}
        >
          Completed <span>{counts.completed}</span>
        </button>
      </div>

      <div className={styles["list__col"]}>
        {filteredList.map((item) => (
          <ListItem itemData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

const ListItem = ({ itemData }) => {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);

  const isPaused = itemData.status === "paused";
  const isActive = itemData.status === "active";
  const isDisabled =
    itemData.status === "draft" || itemData.status === "completed";

  return (
    <div className={styles["listItem"]}>
      <div className={styles["listItem__top"]}>
        <div className={styles["listItem__main"]}>
          <div className={styles["listItem__title"]}>
            <h6>{itemData.title}</h6>
            <div
              className={classNames(
                styles["listItem__status"],
                styles[itemData.status],
              )}
            >
              <span></span> {itemData.status}
            </div>
          </div>
          <p>
            Launched on <b>{itemData.launched}</b>
          </p>
        </div>

        <div className={styles["listItem__row"]}>
          {itemData.list.map((item, index) => (
            <div className={styles["listItem__col"]} key={index}>
              <p className="sm">{item.title}</p>
              <h5>{item.text}</h5>
            </div>
          ))}
        </div>

        <div className={styles["listItem__action"]}>
          <CustomButton
            title={isActive ? "Pause" : isPaused ? "Resume" : itemData.action}
            styleType="back"
            disabled={isDisabled}
            onClick={() => {
              if (isDisabled) return;
            }}
          />
          <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
            <div
              className={styles["dots__item"]}
              onClick={() =>
                navigate("/app/campaign/create", {
                  state: { step: "detail" },
                })
              }
            >
              Edit
            </div>
            <div className={styles["dots__item"]}>Delete</div>
          </Dropdown>
        </div>
      </div>

      <div className={styles["listItem__foot"]}>
        <p className="sm">Channel</p>
        <div className={styles["listItem__tag"]}>
          {itemData.channelIcon}
          {itemData.channelName}
        </div>
      </div>
    </div>
  );
};

export default List;
