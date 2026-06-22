import { filterIcon, searchIcon } from "@/constants/SVG";
import styles from "./search-field.module.scss";
import classNames from "classnames";
import { useState } from "react";

const SearchField = ({
  defaultValue,
  placeholder,
  onChange,
  disabled,
  styleType,
}) => {
  const [mobileActive, setMobileActive] = useState(false);

  const isUniq = styleType === "uniq";

  const handleIconClick = () => {
    if (isUniq) {
      setMobileActive((prev) => !prev);
    }
  };

  return (
    <label className={styles["search__outer"]}>
      <div
        className={classNames(styles["search"], {
          [styles.uniq]: isUniq,
          [styles.active]: mobileActive, 
        })}
      >
        <input
          disabled={disabled}
          type="search"
          placeholder={placeholder || ""}
          defaultValue={defaultValue}
          onChange={onChange}
        />
        <button
          type="button"
          onClick={handleIconClick}
          className={styles["search__icon"]}
        >
          {searchIcon}
        </button>
      </div>

      {!isUniq && (
        <button type="button" className={styles["search__filter"]}>
          {filterIcon}
        </button>
      )}
    </label>
  );
};

export { SearchField };
