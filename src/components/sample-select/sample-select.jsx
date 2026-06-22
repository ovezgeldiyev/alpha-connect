import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./sample-select.module.scss";
import classNames from "classnames";
import { chevronBottom, cubeIcon } from "@/constants/SVG";

const SampleSelect = ({
  placeholder = "Select...",
  list = [],
  selected: selectedProp = null, 
  onChange,
}) => {
  const wrapperRef = useRef(null);
  const [active, setActive] = useState(false);
  const [selected, setSelected] = useState(selectedProp); 

  const handleSelect = (item) => {
    setSelected(item);
    onChange?.(item);
    setActive(false);
  };

  useEffect(() => {
    setSelected(selectedProp);
  }, [selectedProp]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setActive(false);
      }
    };

    if (active) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [active]);

  return (
    <label className={styles["select__outer"]}>
      <div
        ref={wrapperRef}
        className={classNames(styles["select"], {
          [styles.active]: active,
        })}
      >
        <div
          className={styles["select__selected"]}
          onClick={() => setActive((prev) => !prev)}
        >
          <div className={styles["select__selected-icon"]}>{cubeIcon}</div>

          <span>{selected ? selected.value : placeholder}</span>

          {chevronBottom}
        </div>

        <AnimatePresence>
          {active && (
            <motion.div
              className={styles["select__options"]}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.2 }}
            >
              {list.map((item) => (
                <div
                  key={item.id}
                  className={styles["select__option"]}
                  onClick={() => handleSelect(item)}
                >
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

export default SampleSelect;
