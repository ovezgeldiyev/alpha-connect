import React, { useState } from "react";
import styles from "../profiles.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import { dotsIcon, plusIcon } from "@/constants/SVG";
import { productInfoList, productList } from "@/constants/modul";
import { Dropdown } from "@/components/dropdown/dropdown";
import classNames from "classnames";

const Product = () => {
  return (
    <div className={styles["product"]}>
      <div className={styles["product__top"]}>
        <div className={styles["product__title"]}>
          <h5>Product & Service Profiles</h5>
          <p>
            Define and manage your offerings. Alpha AI uses these profiles to
            generate personalized campaign ideas, value statements, and audience
            targeting logic.
          </p>
        </div>
        <CustomButton
          title="Add Product"
          styleType="primary"
          size="xsm"
          icon={plusIcon}
          iconPos="left"
          onClick={() => {}}
        />
      </div>
      <div className={styles["productInfo"]}>
        {productInfoList.map((item, index) => {
          return <InfoItem itemData={item} key={index} />;
        })}
      </div>
      <div className={styles["product__col"]}>
        {productList.map((item, index) => {
          return <ProductItem itemData={item} key={index} />;
        })}
      </div>
    </div>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["infoItem"]}>
      <div className={styles["infoItem__title"]}>
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <h5>{itemData.number}</h5>
    </div>
  );
};
const ProductItem = ({ itemData }) => {
  const [active, setActive] = useState(false);
  return (
    <div className={styles["productItem"]}>
      <div className={styles["productItem__profile"]}>
        <div className={styles["productItem__icon"]}>{itemData.icon}</div>
        <div className={styles["productItem__name"]}>
          <h6 className="sm">{itemData.title}</h6>
          <p className="sm">{itemData.platform}</p>
        </div>
      </div>
      <div className={styles["productItem__col"]}>
        <p className="sm">Performance</p>
        <h6 className="sm">{itemData.performance}%</h6>
      </div>
      <div className={styles["productItem__col"]}>
        <p className="sm">Price Range</p>
        <h6 className="sm">{itemData.range}</h6>
      </div>
      <div className={styles["productItem__action"]}>
        <div
          className={classNames(
            styles["productItem__status"],
            styles[itemData.status],
          )}
        >
          <span></span> {itemData.status}
        </div>
        <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
          <div className={styles["dots__item"]}>Edit Focus</div>
          <div className={styles["dots__item"]}>Delete Focus</div>
        </Dropdown>
      </div>
    </div>
  );
};
export default Product;
