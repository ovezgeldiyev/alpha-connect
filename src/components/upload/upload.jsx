import React from "react";
import styles from "./upload.module.scss";

const Upload = () => {
  return (
    <div className={styles["upload"]}>
      <input type="file" />
      <button type="button">Browse</button>
      <p>Or drag a file here</p>
    </div>
  );
};

export default Upload;
