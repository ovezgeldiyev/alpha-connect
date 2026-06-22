import React, { useMemo, useState } from "react";
import styles from "../performance-monitor.module.scss";
import CustomSelect from "@/components/custom-select/custom-select";
import { engageChartData, performanceTimeList } from "@/constants/modul";
import OverviewChart from "@/components/charts/overview-chart";
import ChannelChart from "@/components/charts/channel-chart";

const Overview = () => {
  const [engageRange, setEngageRange] = useState(performanceTimeList[1]);
  const [chartRange, setChartRange] = useState(performanceTimeList[1]);

  const engageList = useMemo(() => {
    return engageChartData[engageRange.range] || [];
  }, [engageRange]);

  return (
    <div className={styles["overview"]}>
      <div className={styles["overviewMain"]}>
        <div className={styles["overviewTop"]}>
          <h6>Campaign Performance Overview</h6>

          <div className={styles["overviewTop__row"]}>
            <div className={styles["labels"]}>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#2285E2" }} />
                Open
              </div>
              <div className={styles["labels__item"]}>
                <span style={{ backgroundColor: "#13AE6B" }} />
                Conversion
              </div>
            </div>

            <div className={styles["overviewTop__select"]}>
              <CustomSelect
                list={performanceTimeList}
                selected={chartRange}
                styleType="xsm"
                onChange={setChartRange}
              />
            </div>
          </div>
        </div>

        <div className={styles["chart"]}>
          <OverviewChart range={chartRange.range} />
        </div>
      </div>

      <div className={styles["overview__row"]}>
        <div className={styles["overviewContent"]}>
          <div className={styles["overviewTop"]}>
            <h6>Engagement by Segment</h6>
            <div className={styles["overviewTop__row"]}>
              <div className={styles["labels"]}>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#2285E2" }} />
                  Open
                </div>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#13AE6B" }} />
                  Conversion
                </div>
              </div>
              <div className={styles["overviewTop__select"]}>
                <CustomSelect
                  list={performanceTimeList}
                  selected={engageRange}
                  placeholder="Last 30 days"
                  styleType="xsm"
                  onChange={setEngageRange}
                />
              </div>
            </div>
          </div>

          <div className={styles["engage"]}>
            {engageList.map((item) => (
              <EngageItem key={item.id} itemData={item} />
            ))}
          </div>
        </div>

        <div className={styles["overviewContent"]}>
          <div className={styles["overviewTop"]}>
            <h6>Channel Breakdown</h6>
          </div>
          <div className={styles["overviewContent__row"]}>
            <div className={styles["overviewContent__chart"]}>
              <ChannelChart />
              <div className={styles["overviewContent__info"]}>
                <p>Total Channel</p>
                <h4 className="sm">100%</h4>
              </div>
            </div>
            <div className={styles["overviewContent__col"]}>
              <div className={styles["labels"]}>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#2285E2" }} />
                  <p>
                    Email <b>62%</b>
                  </p>
                </div>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#1DC267" }} />
                  <p>
                    LinkedIn <b>25%</b>
                  </p>
                </div>
                <div className={styles["labels__item"]}>
                  <span style={{ backgroundColor: "#F58C54" }} />
                  <p>
                    Automation Triggers <b>13%</b>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const EngageItem = ({ itemData }) => {
  return (
    <div className={styles["engageItem"]}>
      <div className={styles["engageItem__title"]}>
        <h6 className="sm">{itemData.title}</h6>
      </div>
      <div className={styles["engageItem__row"]}>
        <span style={{ backgroundColor: "#2285E2", width: itemData.open }} />
        <span
          style={{ backgroundColor: "#1DC267", width: itemData.conversion }}
        />
        {itemData.empty && (
          <span style={{ backgroundColor: "#EEE7E6", width: itemData.empty }} />
        )}
      </div>
    </div>
  );
};

export default Overview;
