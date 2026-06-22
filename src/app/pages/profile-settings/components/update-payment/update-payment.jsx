import React from "react";
import styles from "./update-payment.module.scss";
import { FormField } from "@/components/form-field/form-field";
import classNames from "classnames";
import { cityList, countryList, stateList } from "@/constants/modul";
import { CustomButton } from "@/components/custom-button/custom-button";
import CustomSelect from "@/components/custom-select/custom-select";

const UpdatePayment = ({ setModal }) => {
  const closeModal = () => setModal(null);

  return (
    <div className={styles["update"]}>
      <div className={styles["update__col"]}>
        <div className={styles["update__group"]}>
          <div className={classNames(styles["update__input"], styles["big"])}>
            <FormField
              label="Card Number"
              placeholder="0000 0000 0000 0000"
              format="card"
            />
          </div>
          <div className={styles["update__input"]}>
            <FormField
              label="Expiration Date"
              placeholder="MM/YYYY"
              format="expiry"
            />
          </div>
          <div className={styles["update__input"]}>
            <FormField label="CVV" placeholder="3–4 digits" format="cvv" />
          </div>
        </div>
        <div className={styles["update__group"]}>
          <div className={styles["update__input"]}>
            <CustomSelect
              label={"Country"}
              list={countryList}
              placeholder={"Select country"}
            />
          </div>
          <div className={styles["update__input"]}>
            <CustomSelect
              label={"State"}
              list={stateList}
              placeholder={"Select state"}
            />
          </div>
          <div className={styles["update__input"]}>
            <CustomSelect
              label={"City"}
              list={cityList}
              placeholder={"Select city"}
            />
          </div>
          <div className={styles["update__input"]}>
            <FormField
              label="Zip Code"
              placeholder="Enter zip code"
              format="zip"
            />
          </div>
        </div>
      </div>
      <div className={styles["update__foot"]}>
        <CustomButton
          title="Cancel"
          styleType="secondary"
          size={"sm"}
          onClick={closeModal}
        />
        <CustomButton
          title="Save Payment Method"
          styleType="primary"
          size={"sm"}
          onClick={closeModal}
        />
      </div>
    </div>
  );
};

export default UpdatePayment;
