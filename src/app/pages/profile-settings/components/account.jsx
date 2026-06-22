import React, { useRef, useState } from "react";
import styles from "../profile-settings.module.scss";
import avatarImage from "@/assets/images/avatar.webp";
import { FormField } from "@/components/form-field/form-field";
import { CustomButton } from "@/components/custom-button/custom-button";
import CustomSelect from "@/components/custom-select/custom-select";
import { timeZoneList } from "@/constants/modul";
import classNames from "classnames";

const Account = () => {
  const [avatar, setAvatar] = useState(avatarImage);
  const fileInputRef = useRef(avatarImage);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };
  return (
    <div className={styles["account"]}>
      <div className={styles["title"]}>
        <h5>Personal Information</h5>
        <p>
          Update your basic account details. These are used across
          communications, personalization, and system notifications.
        </p>
      </div>
      <div className={styles["accountUpload"]}>
        <div className={styles["accountUpload__avatar"]}>
          {avatar ? <img src={avatar} alt="avatar" /> : <span>A</span>}
        </div>
        <button type="button" onClick={handleButtonClick}>
          Upload Picture
        </button>

        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </div>
      <div className={styles["account__row"]}>
        <div className={styles["account__input"]}>
          <FormField
            type="text"
            label={"First Name"}
            defaultValue={"Raymond"}
            placeholder={"First Name"}
          />
        </div>
        <div className={styles["account__input"]}>
          <FormField
            type="text"
            label={"Last Name"}
            defaultValue={"John"}
            placeholder={"Last Name"}
          />
        </div>
        <div className={classNames(styles["account__input"], styles["big"])}>
          <FormField
            type="email"
            label={"Email Address"}
            defaultValue={"raymondjohn3219@sample.com"}
            placeholder={"Email Address"}
            styleType={"filled"}
          />
        </div>
        <div className={styles["account__input"]}>
          <FormField type="text" label={"Phone Number"} />
        </div>
        <div className={styles["account__input"]}>
          <CustomSelect
            label={"Time Zone"}
            list={timeZoneList}
            selected={timeZoneList[0]}
          />
        </div>
      </div>
      <div className={styles["account__foot"]}>
        <CustomButton
          title="Save Changes"
          styleType="primary"
          onClick={() => {}}
        />
      </div>
    </div>
  );
};

export default Account;
