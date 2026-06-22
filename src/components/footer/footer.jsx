import React from "react";
import { Link } from "react-router-dom";
import styles from "./footer.module.scss";
import logo from "@/assets/images/logo.svg";
import {
  facebook,
  instagram,
  linkedin,
  planeIcon,
  twitter,
} from "@/constants/SVG";

export default function Footer() {
  return (
    <footer className={styles["footer"]}>
      <div className="auto__container">
        <div className={styles["footer__inner"]}>
          <div className={styles["footer__inner-row"]}>
            <Link to="/" className={styles["logo"]}>
              <img src={logo} alt="logo" />
            </Link>
            <div className={styles["social"]}>
              <a href="#">{instagram}</a>
              <a href="#">{linkedin}</a>
              <a href="#">{facebook}</a>
              <a href="#">{twitter}</a>
            </div>
          </div>
          <div className={styles["copy"]}>
            <p className="sm">@alphaconnectemail 2025</p>
            <div className={styles["copy__links"]}>
              <a href="#">Terms and Conditions</a>
              <a href="#">Privacy Policy</a>
            </div>
            <div className={styles["copy__tag"]}>
              Made by <b> DigitSky.io</b>
              {planeIcon}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
