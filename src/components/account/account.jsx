import { useEffect, useRef, useState } from "react";
import styles from "./account.module.scss";
import avatar from "@/assets/images/avatar.webp";
import {
  cardIcon,
  companyIcon,
  logoutIcon,
  settingsIcon,
  shieldIcon,
} from "@/constants/SVG";
import { Link, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

const Account = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(false);
  const wrapperRef = useRef(null);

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
  const handleLogout = () => {
    localStorage.clear();
    navigate("/", { replace: true });
  };
  return (
    <div className={styles["account"]} ref={wrapperRef}>
      <div
        className={styles["account__avatar"]}
        onClick={() => setActive((prev) => !prev)}
      >
        <img src={avatar} alt="avatar" />
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className={styles["account__menu"]}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles["accountProfile"]}>
              <div className={styles["accountProfile__avatar"]}>
                <img src={avatar} alt="avatar" />
              </div>
              <div className={styles["accountProfile__name"]}>
                <h6>Raymond Marquee</h6>
                <p>raymondmarquee125@sample.com</p>
              </div>
            </div>

            <Link
              to="/app/profile-settings"
              className={styles["accountLink"]}
              onClick={() => setActive(false)}
            >
              {settingsIcon}
              <p>Profile Settings</p>
            </Link>

            <Link to="/" className={styles["accountLink"]}>
              {companyIcon}
              <p>Company</p>
            </Link>

            <Link
              to="/app/profile-settings"
              state={{ tab: "security" }}
              className={styles["accountLink"]}
              onClick={() => setActive(false)}
            >
              {shieldIcon}
              <p>Security Settings</p>
            </Link>
            <Link
              to="/app/profile-settings"
              state={{ tab: "subscription" }}
              className={styles["accountLink"]}
              onClick={() => setActive(false)}
            >
              {cardIcon}
              <p>Subscription</p>
            </Link>
            <button
              type="button"
              className={styles["accountLink"]}
              onClick={handleLogout}
            >
              {logoutIcon}
              <p>Log Out</p>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Account;
