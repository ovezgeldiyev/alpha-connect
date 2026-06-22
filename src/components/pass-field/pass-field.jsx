import { useState } from "react";
import styles from "./pass-field.module.scss";
import classNames from "classnames";
import { eyeClosed, eyeIcon } from "@/constants/SVG";

const PassField = ({
  error,
  errorText,
  value,
  placeholder,
  onChange,
  disabled,
  icon,
  label,
}) => {
  const [showPass, setShowPass] = useState(false);

  return (
    <label className={styles["input__outer"]}>
      <p>{label}</p>

      <div
        className={classNames(styles["input"], styles["pass"], {
          [styles.error]: error,
          [styles.uniq]: icon,
        })}
      >
        {icon && <span className={styles["input__icon"]}>{icon}</span>}

        <input
          disabled={disabled}
          type={showPass ? "text" : "password"}
          placeholder={placeholder || ""}
          value={value}
          onChange={onChange}
        />

        <button
          type="button"
          onClick={() => setShowPass((prev) => !prev)}
          aria-label={showPass ? "Hide password" : "Show password"}
        >
          {showPass ? eyeIcon : eyeClosed}
        </button>

        {error && <p className={styles["error"]}>{errorText}</p>}
      </div>
    </label>
  );
};

export { PassField };
