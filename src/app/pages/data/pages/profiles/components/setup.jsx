import React from "react";
import styles from "../profiles.module.scss";
import avatar from "@/assets/images/placeholder.webp";
import { CustomButton } from "@/components/custom-button/custom-button";
import {
  facebook,
  instagram,
  linkedin,
  starGrad,
  twitter,
} from "@/constants/SVG";
import { companyInfoList } from "@/constants/modul";

const Setup = () => {
  return (
    <div className={styles["setup"]}>
      <div className={styles["setup__title"]}>
        <h5>Company Profile Setup</h5>
        <p>
          Define your company’s identity, tone, and visual style. Alpha AI uses
          this information to personalize content, maintain brand consistency,
          and tailor campaign messaging.
        </p>
      </div>
      <div className={styles["setupInfo"]}>
        <div className={styles["setupInfo__title"]}>
          <h6>Company Information</h6>
        </div>
        <div className={styles["setupInfo__top"]}>
          <div className={styles["setupInfo__profile"]}>
            <div className={styles["setupInfo__avatar"]}>
              <img src={avatar} alt="avatar" />
            </div>
            <h5>Alpha Connect Labs</h5>
          </div>
          <CustomButton title={"Edit Profile"} styleType="back" />
        </div>
        <div className={styles["setupInfo__row"]}>
          {companyInfoList.map((item, index) => {
            return <SetupItem itemData={item} key={index} />;
          })}
          <div className={styles["setupInfo__item"]}>
            <div className={styles["setupInfo__item-social"]}>
              <a href="#">{instagram}</a>
              <a href="#">{linkedin}</a>
              <a href="#">{facebook}</a>
              <a href="#">{twitter}</a>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["setupInfo"]}>
        <div className={styles["setupInfo__title"]}>
          <h6>Auto-Brand Analysis</h6>
        </div>
        <div className={styles["setupInfo__chart"]}>
          <span style={{ backgroundColor: "#7DB4F4", width: "35%" }}></span>
          <span style={{ backgroundColor: "#4BDE99", width: "28%" }}></span>
          <span style={{ backgroundColor: "#FF7474", width: "29%" }}></span>
          <span style={{ backgroundColor: "#EEA069", width: "8%" }}></span>
        </div>
        <div className={styles["labels"]}>
          <div className={styles["labels__item"]}>
            <span style={{ backgroundColor: "#7DB4F4" }}></span>
            Confident
          </div>
          <div className={styles["labels__item"]}>
            <span style={{ backgroundColor: "#4BDE99" }}></span>
            Conversational
          </div>
          <div className={styles["labels__item"]}>
            <span style={{ backgroundColor: "#FF7474" }}></span>
            Analytical
          </div>
          <div className={styles["labels__item"]}>
            <span style={{ backgroundColor: "#EEA069" }}></span>
            Playful
          </div>
        </div>
        <div className={styles["buy"]}>
          <div className={styles["buy__content"]}>
            <h6>
              {starGrad}{" "}
              <span>Your brand speaks with confidence and clarity</span>{" "}
            </h6>
            <p>
              You balance professionalism with warmth, ideal for B2B engagement.
            </p>
          </div>
          <CustomButton
            title="Change Tone"
            styleType="grad"
            onClick={() => {}}
          />
        </div>
      </div>
    </div>
  );
};
const SetupItem = ({ itemData }) => {
  return (
    <div className={styles["setupInfo__item"]}>
      <div className={styles["setupInfo__item-top"]}>
        {itemData.icon}
        <p className="sm">{itemData.title}</p>
      </div>
      <div className={styles["setupInfo__item-content"]}>
        <p>{itemData.text}</p>
      </div>
    </div>
  );
};
export default Setup;
