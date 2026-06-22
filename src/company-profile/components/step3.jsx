import React, { useState } from "react";
import styles from "../company-profile.module.scss";
import { colorList, toneList } from "@/constants/modul";
import classNames from "classnames";

const Step3 = () => {
  const initialTone =
    toneList.find((item) => item.active)?.id || toneList[0]?.id;

  const [activeTone, setActiveTone] = useState(initialTone);

  return (
    <>
      <div className={styles["brandColor"]}>
        <div className={styles["title"]}>
          <h6>Brand Colors</h6>
          <p>
            Alpha AI automatically detects your brand’s color palette from the
            uploaded logo or guidelines. Adjust or confirm to finalize your
            brand colors.
          </p>
        </div>
        <div className={styles["brandColor__row"]}>
          {colorList.map((item) => (
            <ColorItem itemData={item} key={item.id} />
          ))}
        </div>
        <p className="sm">
          <i>You can edit extracted colors anytime.</i>
        </p>
      </div>
      <div className={styles["brandTone"]}>
        <div className={styles["title"]}>
          <h6>Tone of Voice Selector</h6>
          <p>
            Choose your preferred communication style so Alpha AI matches your
            brand’s personality in generated content.
          </p>
        </div>
        <div className={styles["brandTone__row"]}>
          {toneList.map((item) => (
            <ToneItem
              key={item.id}
              itemData={item}
              active={activeTone === item.id}
              onClick={() => setActiveTone(item.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
};

const ColorItem = ({ itemData }) => {
  const [value, setValue] = useState(itemData.code);

  const isValidHex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(value);

  const isLightColor = (hex) => {
    if (!isValidHex) return false;

    let c = hex.slice(1);
    if (c.length === 3) {
      c = c
        .split("")
        .map((x) => x + x)
        .join("");
    }

    const r = parseInt(c.slice(0, 2), 16);
    const g = parseInt(c.slice(2, 4), 16);
    const b = parseInt(c.slice(4, 6), 16);

    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 200;
  };

  const handleChange = (e) => {
    let val = e.target.value.replace(/[^0-9a-fA-F#]/g, "");

    if (!val.startsWith("#")) {
      val = "#" + val.replace(/^#*/, "");
    }

    setValue(val.slice(0, 7));
  };

  return (
    <div
      className={classNames(styles["brandColor__item"], {
        [styles.invalid]: !isValidHex,
        [styles.light]: isValidHex && isLightColor(value),
      })}
      style={{
        backgroundColor: isValidHex ? value : "transparent",
      }}
    >
      <p className="sm">{itemData.name}</p>

      <span>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          maxLength={7}
          placeholder="#000000"
        />
      </span>
    </div>
  );
};


const ToneItem = ({ itemData, active, onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={classNames(styles["brandTone__item"], {
        [styles.active]: active,
      })}
    >
      {itemData.value}
    </button>
  );
};

export default Step3;
