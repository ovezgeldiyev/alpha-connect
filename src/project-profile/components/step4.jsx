import React from "react";
import styles from "../project-profile.module.scss";
import Upload from "@/components/upload/upload";

const Step4 = () => {
  return (
    <>
      <div className={styles["assets"]}>
        <div className={styles["assets__content"]}>
          <div className={styles["title"]}>
            <h6>Upload Lead Magnet</h6>
            <p>
              Add downloadable or shareable content that attracts leads. Alpha
              AI can use these materials to power campaigns and engagement
              workflows.
            </p>
          </div>
          <Upload />
          <p>
            <i>PDF, MP4, DOCX, PNG — up to 20MB per file</i>
          </p>
        </div>
        <div className={styles["assets__content"]}>
          <div className={styles["title"]}>
            <h6>Upload Marketing Materials</h6>
            <p>
              Add promotional assets Alpha AI can use to build campaigns like
              banners, images, videos, or ad copy templates.
            </p>
          </div>
          <Upload />
          <p>
            <i>PDF, MP4, DOCX, PNG — up to 20MB per file</i>
          </p>
        </div>
      </div>
    </>
  );
};

export default Step4;
