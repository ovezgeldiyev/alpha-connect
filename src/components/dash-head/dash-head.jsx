import React, { useEffect, useState } from "react";
import styles from "./dash-head.module.scss";
import logo from "@/assets/images/logo.svg";
import robot from "@/assets/images/landing/robot.svg";
import classNames from "classnames";
import { SearchField } from "../search-field/search-field";
import { helpIcon, notifIcon } from "@/constants/SVG";
import Account from "../account/account";
import { sampleProjectsList } from "@/constants/modul";
import SampleSelect from "../sample-select/sample-select";
import { Link, useNavigate } from "react-router-dom";
import { Dropdown } from "../dropdown/dropdown";
import NotificationPopup from "../notification-popup/notification-popup";

const DashHead = ({ menu, setMenu }) => {
  const navigate = useNavigate();

  const goToMeet = () => {
    navigate("/app/dashboard", {
      state: { scrollTo: "meet" },
    });
  };
  useEffect(() => {
    document.body.classList.toggle("active", menu);
  }, [menu]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [helpActive, setHelpActive] = useState(false);

  const handleProjectSelect = (item) => {
    if (item.value === "Create New Project") {
      navigate("/app/projects");
    }
  };

  return (
    <div className={styles["header"]}>
      <div className={styles["header__inner"]}>
        <div className={styles["header__side"]}>
          <div
            className={classNames(styles["burger"], menu && styles["active"])}
            onClick={() => setMenu(!menu)}
          >
            <span></span>
          </div>
          <Link to="/" className={styles["header__logo"]}>
            <img src={logo} alt="logo" />
          </Link>
        </div>

        <div className={styles["header__main"]}>
          <div className={styles["header__search"]}>
            <SearchField styleType="uniq" placeholder="Search" />
          </div>

          <div className={styles["header__main-row"]}>
            <div className={styles["header__action"]}>
              <div
                className={styles["headerTag"]}
                onClick={goToMeet}
                role="button"
              >
                <span>
                  <img src={robot} alt="robot" />
                </span>
                <div className={styles["headerTag__inner"]}>
                  <h6>ALPHA AI</h6>
                </div>
              </div>

              <div className={styles["header__select"]}>
                <SampleSelect
                  label="Industry Type"
                  list={sampleProjectsList}
                  selected={sampleProjectsList[1]}
                  onChange={handleProjectSelect}
                />
              </div>
            </div>

            <div className={styles["header__buttons"]}>
              <button
                type="button"
                className={styles["header__drop"]}
                onClick={(e) => {
                  e.stopPropagation();
                  setNotifOpen((p) => !p);
                }}
              >
                {notifIcon}
              </button>

              <NotificationPopup
                open={notifOpen}
                onClose={() => setNotifOpen(false)}
              />
              <Dropdown
                active={helpActive}
                setActive={setHelpActive}
                btnInner={helpIcon}
                styleType="sm"
              >
                <div className={styles["dots__item"]}>Help</div>
                <div className={styles["dots__item"]}>Info</div>
              </Dropdown>
            </div>

            <Account />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashHead;
