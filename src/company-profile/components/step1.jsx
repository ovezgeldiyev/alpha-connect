import React from "react";
import styles from "../company-profile.module.scss";
import { FormField } from "@/components/form-field/form-field";
import classNames from "classnames";
import CustomSelect from "@/components/custom-select/custom-select";
import { cityList, companySizeList, countryList, typeList } from "@/constants/modul";
import { TextField } from "@/components/text-field/text-field";
import { closeIcon } from "@/constants/SVG";
const Step1 = () => {
  return (
    <div className={styles["brand"]}>
      <div className={styles["brand__row"]}>
        <div className={classNames(styles["brand__input"], styles["big"])}>
          <FormField
            type="text"
            label={"Company Name"}
            placeholder={"Your company name here"}
          />
        </div>
        <div className={classNames(styles["brand__input"], styles["big"])}>
          <FormField
            type="text"
            styleType="uniq"
            urlStart="https://"
            label={"Company Website"}
            placeholder={"Your company name here"}
          />
        </div>
        <div className={styles["brand__input"]}>
          <CustomSelect
            label={"Industry Type"}
            list={typeList}
            placeholder={"Choose your Industry type"}
          />
        </div>
        <div className={styles["brand__input"]}>
          <CustomSelect
            label={"Company Size"}
            list={companySizeList}
            placeholder={"Select your company size"}
          />
        </div>
        <div className={styles["brand__input"]}>
          <CustomSelect
            label={"Country"}
            list={countryList}
            placeholder={"Select"}
          />
        </div>
        <div className={styles["brand__input"]}>
          <CustomSelect
            label={"City"}
            list={cityList}
            placeholder={"Select"}
          />
        </div>
        <div className={styles["brand__input"]}>
          <FormField
            type="email"
            label={"Email"}
            placeholder={"@company.com"}
          />
        </div>
        <div className={styles["brand__input"]}>
          <FormField type="tell" label={"Phone"} placeholder={"+41"} />
        </div>
        <div className={classNames(styles["brand__input"], styles["big"])}>
          <TextField
            label={"Company Description"}
            row={5}
            placeholder="Describe what your company does…"
            type="text"
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
      </div>
      <div className={styles["brandKey"]}>
        <div className={styles["brandKey__title"]}>
          <h6>Core Keywords</h6>
          <p>
            Add key terms that describe your company, products, or audience.
            Alpha AI uses these keywords to fine-tune campaign targeting and
            messaging relevance.
          </p>
        </div>
        <div className={styles["brandKey__input"]}>
          <FormField
            type="text"
            placeholder={"Eg: SaaS, digital growth, AI marketing"}
          />
        </div>
        <div className={styles["brandKey__tags"]}>
          <div className={styles["brandKey__tag"]}>
            <p>Email automation</p>
            <button type="button"> {closeIcon} </button>
          </div>
          <div className={styles["brandKey__tag"]}>
            <p>AI marketing</p>
            <button type="button"> {closeIcon} </button>
          </div>
          <div className={styles["brandKey__tag"]}>
            <p>Customer engagement </p>
            <button type="button"> {closeIcon} </button>
          </div>
          <div className={styles["brandKey__tag"]}>
            <p>Lead generation </p>
            <button type="button"> {closeIcon} </button>
          </div>
          <div className={styles["brandKey__tag"]}>
            <p>Campaign optimization </p>
            <button type="button"> {closeIcon} </button>
          </div>
        </div>
      </div>
      <div className={styles["brandSocial"]}>
        <div className={styles["brandSocial__title"]}>
          <h6>Social Media Links</h6>
        </div>
        <div className={styles["brandSocial__col"]}>
          <div className={styles["brandSocial__item"]}>
            <p>Instagram</p>
            <div className={styles["brandSocial__input"]}>
              <FormField
                type="text"
                styleType="uniq"
                urlStart="https://instagram.com/"
                placeholder={"Username"}
              />
            </div>
          </div>
          <div className={styles["brandSocial__item"]}>
            <p>Linkedin</p>
            <div className={styles["brandSocial__input"]}>
              <FormField
                type="text"
                styleType="uniq"
                urlStart="https://linkedin.com/"
                placeholder={"Username"}
              />
            </div>
          </div>
          <div className={styles["brandSocial__item"]}>
            <p>Facebook</p>
            <div className={styles["brandSocial__input"]}>
              <FormField
                type="text"
                styleType="uniq"
                urlStart="https://facebook.com/"
                placeholder={"Username"}
              />
            </div>
          </div>
          <div className={styles["brandSocial__item"]}>
            <p>X</p>
            <div className={styles["brandSocial__input"]}>
              <FormField
                type="text"
                styleType="uniq"
                urlStart="https://x.com/"
                placeholder={"Username"}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step1;
