import React from "react";
import styles from "./sidebar.module.scss";

import { NavLink } from "react-router-dom";
import classNames from "classnames";
import {
  automationIcon,
  dashIcon,
  dataIcon,
  monitorIcon,
  settingsIcon,
} from "@/constants/SVG";

const Sidebar = ({ menu, setMenu }) => {
  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };
  return (
    <aside
      className={classNames(styles["sidebar"], menu && styles["active"])}
      onClick={close}
    >
      <div className={styles["sidebar__inner"]}>
        <ul className={styles["sidebar__links"]}>
          <li>
            <NavLink to="/app/dashboard" onClick={() => setMenu(false)}>
              {dashIcon}
              Control Center
            </NavLink>
          </li>
          <li>
            <NavLink to="/app/data" onClick={() => setMenu(false)}>
              {dataIcon}
              Data & Profiles
            </NavLink>
          </li>
          <li>
            <NavLink to="/app/campaign" onClick={() => setMenu(false)}>
              {automationIcon}
              Campaign Automation
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/app/performance-monitor"
              onClick={() => setMenu(false)}
            >
              {monitorIcon}
              Performance Monitor
            </NavLink>
          </li>
          {/* <li>
            <NavLink to="/" onClick={() => setMenu(false)}>
              {settingsIcon}
              System Settings
            </NavLink>
          </li> */}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
