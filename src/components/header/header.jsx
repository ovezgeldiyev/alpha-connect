import React from "react";
import logo from "@/assets/images/logo.svg";
import styles from "./header.module.scss";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import classNames from "classnames";
import { CustomButton } from "../../components/custom-button/custom-button";
export default function Header({ logged }) {
  const [menu, setMenu] = useState(false);
  const location = useLocation();
  const [isSticky, setIsSticky] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const navigate = useNavigate();

  useEffect(() => {
    if (menu) {
      document.body.classList.add("active");
    } else {
      document.body.classList.remove("active");
    }
  }, [menu]);
  useEffect(() => {
    window.scrollTo(0, 0);
    setMenu(false);
    document.body.classList.remove("active");
  }, [location]);
  const close = (e) => {
    if (e.target === e.currentTarget) setMenu(false);
  };
  useEffect(() => {
    function scrollFunc() {
      if (window.scrollY >= 60) {
        setIsSticky(true);
      } else setIsSticky(false);
    }
    window.addEventListener("scroll", function () {
      scrollFunc();
    });
    return () => {
      window.removeEventListener("scroll", function () {
        scrollFunc();
      });
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll(".anchor");
      const scrollPosition = window.scrollY + 100;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionId = section.getAttribute("id");

        if (scrollPosition >= sectionTop) {
          setActiveLink(sectionId);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={classNames(
        styles["header"],
        isSticky && styles["sticky"],
        menu && styles["active"]
      )}
    >
      <div className="auto__container ex">
        <div className={styles["header__inner"]}>
          <Link to="/" className={styles["header__inner-logo"]}>
            <img src={logo} alt="logo" />
          </Link>
          <div className={styles["header__inner-side"]}>
            <nav
              className={classNames(styles["nav"], menu && styles["active"])}
              onClick={close}
            >
              <div className={styles["nav__inner"]}>
                {logged ? (
                  <div
                    className={styles["avatar__outer"]}
                    onClick={() => navigate("/user-profile")}
                  >
                    <h6>GolfPro92</h6>
                    <div div className={styles["avatar"]}></div>
                  </div>
                ) : (
                  <div className={styles["nav__inner-buttons"]}>
                    <Link to="/auth/" className={styles["nav__inner-link"]}>
                      Login
                    </Link>
                    <CustomButton
                      title="Register"
                      styleType="primary"
                      onClick={() => navigate("/auth/sign-up")}
                    />
                  </div>
                )}
              </div>
            </nav>
            <div
              className={classNames(styles["burger"], menu && styles["active"])}
              id="menuBtn"
              onClick={() => {
                setMenu(!menu);
              }}
            >
              <span></span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
