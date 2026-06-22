import React from "react";
import styles from "./engage-chart.module.scss";

const EngageChart = ({ data = null }) => {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const times = ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"];

  const defaultData = [
    [0, 0, 0, 0, 0, 0, 0, 0, 2], // Mon
    [0, 0, 0, 2, 1, 0, 0, 1, 0], // Tue
    [0, 1, 1, 2, 2, 2, 1, 2, 0], // Wed
    [0, 2, 2, 2, 2, 2, 2, 2, 0], // Thu
    [0, 1, 2, 2, 2, 2, 2, 0, 2], // Fri
    [0, 0, 1, 2, 2, 0, 0, 0, 1], // Sat
    [0, 0, 0, 1, 1, 0, 0, 0, 2], // Sun
  ];

  const engagementData = data || defaultData;

  const getCellColor = (level) => {
    switch (level) {
      case 0:
        return "#EEE7E6";
      case 1:
        return "rgba(238, 86, 34, 0.4)";
      case 2:
        return "#EE5622";
      default:
        return "#EEE7E6";
    }
  };

  const getTooltipText = (level) => {
    switch (level) {
      case 0:
        return "No engagement";
      case 1:
        return "Low engagement";
      case 2:
        return "High engagement";
      default:
        return "No engagement";
    }
  };

  return (
    <div className={styles.heatmapContainer}>
      <div className={styles.timesHeader}>
        <div className={styles.emptyCorner}></div>
        {times.map((time, index) => (
          <div key={index} className={styles.timeLabel}>
            {time}
          </div>
        ))}
      </div>

      <div className={styles.heatmapGrid}>
        <div className={styles.daysLabels}>
          {days.map((day, index) => (
            <div key={index} className={styles.dayLabel}>
              {day}
            </div>
          ))}
        </div>

        <div className={styles.cellsGrid}>
          {engagementData.map((row, rowIndex) => (
            <div key={rowIndex} className={styles.row}>
              {row.map((level, colIndex) => (
                <div
                  key={`${rowIndex}-${colIndex}`}
                  className={styles.cell}
                  style={{
                    backgroundColor: getCellColor(level),
                  }}
                  title={`${days[rowIndex]} ${times[colIndex]}: ${getTooltipText(level)}`}
                >
                  <span className={styles.tooltip}>
                    {days[rowIndex]} {times[colIndex]}: {getTooltipText(level)}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EngageChart;