import { motion } from "framer-motion";
import ReactDom from "react-dom";
import styles from "./modal.module.scss";
import { closeCircle } from "../../constants/SVG";

const Modal = ({ title, text, setModal, children }) => {
  const closeFunc = (e) => {
    if (e.currentTarget === e.target) setModal(null);
  };
  const portalTarget = document.getElementById("popups");
  if (!portalTarget) {
    console.error("No element with ID 'popups' found in the DOM.");
    return null; // Prevent rendering if the target is not available
  }
  return ReactDom.createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      exit={{ opacity: 0 }}
      className={styles["modal"]}
      onClick={closeFunc}
    >
      <motion.div
        initial={{ opacity: 0, x: 0 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.4 }}
        exit={{ opacity: 0, x: 0 }}
        className={styles["modal__inner"]}
      >
        {title && (
          <div className={styles["modal__head"]}>
            <h3 className="sm">{title}</h3>
            <button
              onClick={closeFunc}
              type="button"
              className={styles["modal__inner-close"]}
            >
              {closeCircle}
            </button>
          </div>
        )}

        <div className={styles["modal__body"]}>
          {" "}
          {children ?? "No content available"}
        </div>
      </motion.div>
    </motion.div>,
    portalTarget,
  );
};
export { Modal };
