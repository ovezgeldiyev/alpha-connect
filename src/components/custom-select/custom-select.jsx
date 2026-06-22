import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./custom-select.module.scss";
import classNames from "classnames";
import { chevronBottom } from "@/constants/SVG";

const CustomSelect = ({
  label,
  placeholder = "Select...",
  selected = null,
  list = [],
  compareKey = "value",
  onChange,
  styleType,
  disabled = false,
}) => {
  const wrapper = useRef(null);
  const [active, setActive] = useState(false);
  const [currentSelected, setCurrentSelected] = useState(selected);

  const isUniq = styleType === "uniq";

  const currentList = currentSelected
    ? list.filter((item) => item[compareKey] !== currentSelected[compareKey])
    : list;

  const onSelect = (item) => {
    if (disabled) return;
    setCurrentSelected(item);
    onChange?.(item);
    setActive(false);
  };

  useEffect(() => {
    setCurrentSelected(selected);
  }, [selected]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapper.current && !wrapper.current.contains(e.target)) {
        setActive(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <label
      className={classNames(styles["select__outer"], {
        [styles.dark]: styleType === "dark",
        [styles.disabled]: disabled,
      })}
    >
      {label && <p>{label}</p>}

      <div
        ref={wrapper}
        className={classNames(styles["select"], {
          [styles.active]: active,
          [styles.placeholder]: !currentSelected,
          [styles.uniq]: isUniq,
          [styles.dark]: styleType === "dark",
          [styles.sm]: styleType === "sm",
          [styles.xsm]: styleType === "xsm",
          [styles.disabled]: disabled,
        })}
      >
        <div
          className={styles["select__selected"]}
          onClick={() => {
            if (disabled) return;
            setActive((prev) => !prev);
          }}
        >
          {currentSelected ? (
            <div className={styles["select__selected-inner"]}>
              {isUniq && (
                <div className={styles["select__selected-logo"]}>
                  {currentSelected.logo && (
                    <img
                      src={currentSelected.logo}
                      alt={currentSelected.value}
                    />
                  )}
                </div>
              )}
              <span>{currentSelected.value}</span>
            </div>
          ) : (
            <span>{placeholder}</span>
          )}
          {chevronBottom}
        </div>

        <AnimatePresence>
          {active && !disabled && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
              className={styles["select__options"]}
            >
              {currentList.map((item) => (
                <div
                  key={item.id}
                  className={styles["select__option"]}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelect(item);
                  }}
                >
                  {isUniq && (
                    <div className={styles["select__option-logo"]}>
                      {item.logo && (
                        <img src={item.logo} alt={item.value} />
                      )}
                    </div>
                  )}
                  <span>{item.value}</span>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </label>
  );
};

export default CustomSelect;
