import React from "react";
import styles from "../dashboard.module.scss";
import robot from "@/assets/images/landing/robot.svg";
import { arrowRight, microphoneIcon, starGrad } from "@/constants/SVG";
import { dashMeetList } from "@/constants/modul";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
const Meet = () => {
  return (
    <div className={styles["meet"]}>
      <div className={styles["meet__row"]}>
        <div className={styles["meetContent"]}>
          <div className={styles["meetContent__icon"]}>
            <img src={robot} alt="robot" />
          </div>
          <div className={styles["meetContent__title"]}>
            <h5>
              Meet Alpha
              <span> AI </span>
            </h5>
            <p>
              Your intelligent assistant for smarter campaigns. Alpha AI
              analyzes your data and gives you insights to boost performance.
            </p>
          </div>
        </div>
        <div className={styles["meet__wrapper"]}>
          <Swiper
            speed={800}
            slidesPerView="auto"
            spaceBetween={20}
            className={styles["meet__slider"]}
          >
            {dashMeetList.map((item, index) => (
              <SwiperSlide key={index}>
                <MeetItem itemData={item} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
      <div className={styles["meetInput"]}>
        <input type="text" placeholder="Start talking with Alpha AI..." />
        <button type="button">{microphoneIcon}</button>
      </div>
    </div>
  );
};
const MeetItem = ({ itemData }) => {
  return (
    <div className={styles["meetItem"]}>
      <div className={styles["meetItem__title"]}>
        <span>{starGrad}</span>
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <div className={styles["meetItem__row"]}>
        <p className="sm">{itemData.text}</p>
        <span>{arrowRight}</span>
      </div>
    </div>
  );
};
export default Meet;
