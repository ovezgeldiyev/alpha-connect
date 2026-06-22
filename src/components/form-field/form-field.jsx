// import styles from "./form-field.module.scss";
// import classNames from "classnames";

// const FormField = ({
//   error,
//   errorText,
//   defaultValue,
//   type = "text",
//   placeholder,
//   onChange,
//   disabled,
//   icon,
//   label,
//   styleType,
//   urlStart,
//   min,
//   max,
// }) => {
//   const isUniq = styleType === "uniq" && urlStart;

//   return (
//     <label className={styles["input__outer"]}>
//       {label && <p>{label}</p>}

//       <div
//         className={classNames(styles["input"], {
//           [styles.error]: error,
//           [styles.uniq]: styleType === "uniq",
//           [styles.filled]: styleType === "filled",
//           [styles.withPrefix]: isUniq,
//         })}
//       >
//         {icon && <span className={styles["input__icon"]}>{icon}</span>}

//         {isUniq && <span className={styles["input__prefix"]}>{urlStart}</span>}

//         <input
//           disabled={disabled}
//           type={type}
//           placeholder={placeholder || ""}
//           defaultValue={defaultValue}
//           onChange={onChange}
//           {...(type === "number" ? { min, max } : {})}
//         />
//         {error && <p className={styles["error"]}>{errorText}</p>}
//       </div>
//     </label>
//   );
// };

// export { FormField };


import styles from "./form-field.module.scss";
import classNames from "classnames";
import { useState } from "react";

const formatters = {
  card: (v) =>
    v
      .replace(/\D/g, "")
      .slice(0, 16)
      .replace(/(.{4})/g, "$1 ")
      .trim(),

  expiry: (v) =>
    v
      .replace(/\D/g, "")
      .slice(0, 6)
      .replace(/^(\d{2})(\d{0,4})/, "$1/$2"),

  cvv: (v) => v.replace(/\D/g, "").slice(0, 4),

  zip: (v) => v.replace(/\D/g, "").slice(0, 10),
};

const FormField = ({
  error,
  errorText,
  defaultValue = "",
  type = "text",
  placeholder,
  onChange,
  disabled,
  icon,
  label,
  styleType,
  urlStart,
  min,
  max,
  format, 
}) => {
  const isUniq = styleType === "uniq" && urlStart;


  const [value, setValue] = useState(defaultValue);

  const isFormatted = Boolean(format && formatters[format]);

  const handleChange = (e) => {
    let val = e.target.value;

    if (isFormatted) {
      val = formatters[format](val);
      setValue(val);
      onChange?.(val);
    } else {
      onChange?.(e);
    }
  };

  return (
    <label className={styles["input__outer"]}>
      {label && <p>{label}</p>}

      <div
        className={classNames(styles["input"], {
          [styles.error]: error,
          [styles.uniq]: styleType === "uniq",
          [styles.filled]: styleType === "filled",
          [styles.withPrefix]: isUniq,
        })}
      >
        {icon && <span className={styles["input__icon"]}>{icon}</span>}
        {isUniq && <span className={styles["input__prefix"]}>{urlStart}</span>}

        <input
          disabled={disabled}
          type={isFormatted ? "text" : type}
          placeholder={placeholder || ""}
          value={isFormatted ? value : undefined}
          defaultValue={!isFormatted ? defaultValue : undefined}
          onChange={handleChange}
          inputMode={isFormatted ? "numeric" : undefined}
          {...(!isFormatted && type === "number" ? { min, max } : {})}
        />

        {error && <p className={styles["error"]}>{errorText}</p>}
      </div>
    </label>
  );
};

export { FormField };
