import React, { useRef, useState } from "react";
import styles from "../company-profile.module.scss";
import Upload from "@/components/upload/upload";

const Step2 = () => {
  const [logo, setLogo] = useState(null);
  const fileInputRef = useRef(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      setLogo(reader.result);
    };
    reader.readAsDataURL(file);
  };

  return (
    <>
      <div className={styles["brandLogo"]}>
        <div className={styles["title"]}>
          <h6>Upload Company Logo</h6>
          <p>
            Upload your brand logo so Alpha AI can visually identify your
            company and personalize campaign templates.
          </p>
        </div>

        <div className={styles["brandLogo__upload"]}>
          <div className={styles["brandLogo__image"]}>
            {logo ? <img src={logo} alt="Company Logo" /> : <span>A</span>}
          </div>

          <button type="button" onClick={handleButtonClick}>
            Upload Picture
          </button>

          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div>
      </div>

      <div className={styles["brandGuide"]}>
        <div className={styles["title"]}>
          <h6>Upload Brand Guidelines (Optional)</h6>
          <p>
            Brand guidelines, templates, brochures, or any other assets we can
            use to keep your campaigns consistent and on-brand.
          </p>
        </div>
        <Upload />
      </div>
    </>
  );
};

export default Step2;
