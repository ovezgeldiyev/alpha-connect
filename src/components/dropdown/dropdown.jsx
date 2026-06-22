import classNames from "classnames";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./dropdown.module.scss";

const Dropdown = ({ active, setActive, children, btnInner, styleType }) => {
  const wrapper = useRef(null);

  useEffect(() => {
    const windowClick = (e) => {
      if (wrapper.current && !wrapper.current.contains(e.target)) {
        setActive(false);
      }
    };

    if (active) {
      window.addEventListener("click", windowClick);
    }

    return () => window.removeEventListener("click", windowClick);
  }, [active]);

  return (
    <div
      ref={wrapper}
      className={classNames(styles["dropdown"], {
        [styles.active]: active,
        [styles.sm]: styleType === "sm",
      })}
    >
      <div
        className={styles["dropdown__btn"]}
        onClick={() => setActive(!active)}
      >
        {btnInner}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className={styles["dropdown__options"]}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export { Dropdown };
