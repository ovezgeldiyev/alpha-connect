import React, { useState } from "react";
import styles from "../profiles.module.scss";
import { CustomButton } from "@/components/custom-button/custom-button";
import {
  completedCheck,
  dotIcon,
  dotsIcon,
  loadCircle,
  loadCircle2,
  loadingIcon,
} from "@/constants/SVG";
import classNames from "classnames";
import { dataInfoList, historyTableList } from "@/constants/modul";
import { Dropdown } from "@/components/dropdown/dropdown";
import { useNavigate } from "react-router-dom";

const Import = () => {
  const navigate = useNavigate();
  return (
    <div className={styles["import"]}>
      <div className={styles["import__title"]}>
        <h5>Automated Data Import</h5>
        <p>
          Import prospect lists or CRM data. Alpha AI will clean, decrypt, and
          segment them automatically.
        </p>
      </div>
      <div className={styles["upload"]}>
        <input type="file" />
        <p>
          <b>Upload Your Data File </b>
          (JSON Format)
        </p>
        <button type="button">Select File</button>
      </div>
      <div className={styles["buy"]}>
        <div className={styles["buy__content"]}>
          <h6>Buy Verified Leads From Us</h6>
          <p>
            Purchase high-quality, verified lead data tailored to your project’s
            target market.
          </p>
        </div>
        <CustomButton
          title="Buy Now"
          styleType="dark"
          onClick={() => navigate("order-leads")}
        />
      </div>
      <div className={styles["pipe"]}>
        <div className={styles["pipe__title"]}>
          <h6>Auto-Processing Pipeline</h6>
          <p>
            Multi-stage pipeline for decrypting, cleaning, enriching, scoring,
            and segmenting every record of your dataset
          </p>
        </div>
        <div className={styles["pipe__main"]}>
          <div className={classNames(styles["pipeItem"], styles["completed"])}>
            <div className={styles["pipeItem__icon"]}>{completedCheck}</div>
            <div className={styles["pipeItem__row"]}>
              <div className={styles["pipeItem__title"]}>
                <h6>Decryption</h6>
                <p className="sm">2,430 / 2,430</p>
              </div>
              <div
                className={classNames(
                  styles["pipeItem__status"],
                  styles["completed"],
                )}
              >
                <span></span>
                Completed
              </div>
            </div>
          </div>
          <div className={classNames(styles["pipeItem"], styles["progress"])}>
            <div className={styles["pipeItem__icon"]}>{loadingIcon}</div>
            <div className={styles["pipeItem__row"]}>
              <div className={styles["pipeItem__title"]}>
                <h6>Psychological Profile Analysis</h6>
              </div>
              <div
                className={classNames(
                  styles["pipeItem__status"],
                  styles["progress"],
                )}
              >
                <span></span>
                In Progress
              </div>
            </div>
            <div className={styles["pipeItem__content"]}>
              <div className={styles["pipeItem__progress"]}>
                <p className="sm">67%</p>
                <div className={styles["pipeItem__progress-bar"]}>
                  <span style={{ maxWidth: "70%" }}></span>
                </div>
              </div>
              <ul className={styles["pipeItem__list"]}>
                <li>
                  {completedCheck}
                  <p className="sm">1,240 / 2,430 records processed.</p>
                </li>
                <li className={styles["loading"]}>
                  {loadCircle}
                  <p className="sm">Detected persona clusters: 3 active</p>
                </li>
                <li className={styles["loading"]}>
                  {loadCircle2}
                  <p className="sm">Average tone alignment: 82%</p>
                </li>
              </ul>
            </div>
          </div>
          <div className={classNames(styles["pipeItem"], styles["waiting"])}>
            <div className={styles["pipeItem__icon"]}>{dotIcon}</div>
            <div className={styles["pipeItem__row"]}>
              <div className={styles["pipeItem__title"]}>
                <h6>Auto-Segmentation</h6>
                <p className="sm">0 / 2,430</p>
              </div>
              <div
                className={classNames(
                  styles["pipeItem__status"],
                  styles["waiting"],
                )}
              >
                <span></span>
                Waiting
              </div>
            </div>
          </div>
          <div className={classNames(styles["pipeItem"], styles["waiting"])}>
            <div className={styles["pipeItem__icon"]}>{dotIcon}</div>
            <div className={styles["pipeItem__row"]}>
              <div className={styles["pipeItem__title"]}>
                <h6>Buying Intent Scoring</h6>
                <p className="sm">0 / 2,430</p>
              </div>
              <div
                className={classNames(
                  styles["pipeItem__status"],
                  styles["waiting"],
                )}
              >
                <span></span>
                Waiting
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={styles["info"]}>
        <div className={styles["info__title"]}>
          <h6>Processing Status</h6>
        </div>
        <div className={styles["info__row"]}>
          {dataInfoList.map((item, index) => {
            return <InfoItem itemData={item} key={index} />;
          })}
        </div>
      </div>
      <div className={styles["history"]}>
        <div className={styles["history__title"]}>
          <h6>Import History</h6>
        </div>
        <div className={styles["table__wrapper"]}>
          <table className={styles["table"]}>
            <thead>
              <tr>
                <th>DATAset name</th>
                <th>RECORDS</th>
                <th>status</th>
                <th>Last UPLOADED</th>
                <th>-</th>
              </tr>
            </thead>
            <tbody>
              {historyTableList.map((item, index) => {
                return <TableRow itemData={item} key={index} />;
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
const InfoItem = ({ itemData }) => {
  return (
    <div className={styles["infoItem"]}>
      <div className={styles["infoItem__title"]}>
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <h5>{itemData.number}</h5>
    </div>
  );
};
const TableRow = ({ itemData }) => {
  const [active, setActive] = useState(false);
  return (
    <tr>
      <td>{itemData.name}</td>
      <td>
        <h6>RECORDS</h6> {itemData.records}
      </td>
      <td>
        <div
          className={classNames(
            styles["table__status"],
            styles[itemData.status],
          )}
        >
          <span></span> {itemData.status}
        </div>
      </td>
      <td>
        <h6>LAST UPLOADED</h6>
        {itemData.date}
      </td>
      <td>
        <Dropdown active={active} setActive={setActive} btnInner={dotsIcon}>
          <div className={styles["dots__item"]}>Edit Focus</div>
          <div className={styles["dots__item"]}>Delete Focus</div>
        </Dropdown>
      </td>
    </tr>
  );
};
export default Import;
