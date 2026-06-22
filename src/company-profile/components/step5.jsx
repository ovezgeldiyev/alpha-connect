import React from "react";
import styles from "../company-profile.module.scss";
import {
  bagIcon,
  facebook,
  globeIcon,
  instagram,
  linkedin,
  locationIcon,
  mailIcon,
  phoneIcon,
  twitter,
  usersIcon,
} from "@/constants/SVG";
import { colorList } from "@/constants/modul";

const Step5 = () => {
  return (
    <div className={styles["review"]}>
      <div className={styles["reviewProfile"]}>
        <div className={styles["reviewProfile__logo"]}>
          <span>A</span>
        </div>
        <div className={styles["reviewProfile__content"]}>
          <h4 className="sm">Alpha Connect Labs</h4>
          <div className={styles["reviewProfile__links"]}>
            <p>
              {globeIcon}
              www.alphaconnect.ai
            </p>
            <p>
              {mailIcon}
              contact@alphaconnect.ai
            </p>
          </div>
        </div>
      </div>
      <div className={styles["review__col"]}>
        <div className={styles["reviewContent"]}>
          <h6 className="sm">Description</h6>
          <p>
            A SaaS studio building intelligent automation tools for project
            creation, funnels, lead generation, and client acquisition.
          </p>
        </div>
        <div className={styles["reviewContent"]}>
          <div className={styles["reviewContent__row"]}>
            <p>
              {bagIcon}
              Marketing Automation
            </p>
          </div>
          <div className={styles["reviewContent__row"]}>
            <p>
              {usersIcon}
              51 - 200
            </p>
          </div>
          <div className={styles["reviewContent__row"]}>
            <p>
              {locationIcon}
              London, United Kingdom
            </p>
          </div>
          <div className={styles["reviewContent__row"]}>
            <p>
              {phoneIcon}
              +44 372 1782 09
            </p>
          </div>
        </div>
        <div className={styles["reviewContent"]}>
          <div className={styles["reviewContent__row"]}>
            <p>
              {instagram}
              <b>Instagram</b>
            </p>
            <p>@alphaconnect</p>
          </div>
          <div className={styles["reviewContent__row"]}>
            <p>
              {linkedin}
              <b>LinkedIn</b>
            </p>
            <p>@alphaconnect</p>
          </div>
          <div className={styles["reviewContent__row"]}>
            <p>
              {facebook}
              <b>Facebook</b>
            </p>
            <p>@alphaconnect</p>
          </div>
          <div className={styles["reviewContent__row"]}>
            <p>
              {twitter}
              <b>X</b>
            </p>
            <p>@alphaconnect</p>
          </div>
        </div>
      </div>
      <div className={styles["brandColor__row"]}>
        {colorList.map((item) => (
          <ColorItem itemData={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};
const ColorItem = ({ itemData }) => {
  return (
    <div
      className={styles["brandColor__item"]}
      style={{ backgroundColor: itemData.code }}
    >
      <span className={styles["brandColor__item-inner"]}>{itemData.code}</span>
    </div>
  );
};
export default Step5;
