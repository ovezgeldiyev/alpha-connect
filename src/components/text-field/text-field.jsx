import { useState } from "react";
import styles from "./text-field.module.scss";

const TextField = ({
  label,
  value,
  row,
  placeholder,
  onChange,
  disabled,
}) => {
  const [more, setMore] = useState(false);

  return (
    <label className={styles["input__outer"]}>
      {label && <p>{label}</p>}

      <div className={styles["input"]}>
        <textarea
          rows={row ? row : more ? 10 : 5}
          placeholder={placeholder || ""}
          value={value}
          onChange={onChange}
          disabled={disabled}
        />
      </div>
    </label>
  );
};

export { TextField };
