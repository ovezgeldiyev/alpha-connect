import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import styles from "./notification-popup.module.scss";
import { mailIcon, notifIcon } from "@/constants/SVG";
import { notificationsList } from "@/constants/modul";

const NotificationPopup = ({ open, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        onClose();
      }
    };

    if (open) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={ref}
          className={styles["notif"]}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          transition={{ duration: 0.2 }}
        >
          <h6>Notifications</h6>

          <ul>
            {notificationsList.map((item) => (
              <li key={item.id}>
                <span className={styles["icon"]}>{mailIcon}</span>
                <div  className={styles["notif__content"]}>
                  <p>{item.text}</p>
                  <span className={styles["time"]}>{item.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default NotificationPopup;
