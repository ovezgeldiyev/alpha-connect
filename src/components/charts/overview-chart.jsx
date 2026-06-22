import React, { useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
} from "chart.js";
import { Chart } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  PointElement,
  LineElement,
);

const defaultChartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  indexAxis: "x",
  plugins: {
    legend: { display: false },
    tooltip: {
      mode: "index",
      intersect: false,
      backgroundColor: "rgba(0, 0, 0, 0.7)",
      titleColor: "#fff",
      bodyColor: "#fff",
      padding: 12,
      cornerRadius: 6,
      callbacks: {
        label: (context) => `${context.dataset.label}: ${context.parsed.y}%`,
      },
    },
  },
  scales: {
    x: {
      stacked: true,
      grid: { display: false, drawBorder: false },
      ticks: { color: "#574E4C", padding: 6, font: { size: 12 } },
    },
    y: {
      stacked: true,
      beginAtZero: true,
      max: 100,
      min: 0,
      grid: { color: "#EEE7E6", drawBorder: false },
      ticks: {
        color: "#574E4C",
        font: { size: 12 },
        stepSize: 20,
        callback: (v) => v + "%",
      },
      border: { display: false },
    },
  },
  elements: {
    bar: { barPercentage: 0.1, categoryPercentage: 0.1, borderSkipped: false },
  },
};

const getChartDataByRange = (range) => {
  switch (range) {
    case "7d":
      return {
        labels: ["1", "2", "3", "4", "5", "6", "7"],
        datasets: [
          {
            label: "Conversion",
            data: [27, 43, 27, 15, 5, 22, 18],
            backgroundColor: "#1DC267",
            borderWidth: 0,
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomLeft: 5,
              bottomRight: 5,
            },
          },
          {
            label: "Open",
            data: [22, 48, 48, 24, 10, 28, 32],
            backgroundColor: "#2285E2",
            borderColor: "#FFFFFF",
            borderWidth: {
              top: 0,
              bottom: 2,
            },
            borderRadius: {
              topLeft: 5,
              topRight: 5,
              bottomLeft: 0,
              bottomRight: 0,
            },
          },
        ],
      };

    case "30d":
      return {
        labels: ["3", "6", "9", "12", "15", "18", "21", "24", "27", "30"],
        datasets: [
          {
            label: "Conversion",
            data: [41, 25, 34, 7, 28, 27, 43, 27, 15, 5],
            backgroundColor: "#1DC267",
            borderWidth: 0,
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomLeft: 5,
              bottomRight: 5,
            },
          },
          {
            label: "Open",
            data: [59, 56, 15, 18, 11, 22, 48, 48, 24, 10],
            backgroundColor: "#2285E2",
            borderColor: "#FFFFFF",
            borderWidth: {
              top: 0,
              bottom: 2,
            },
            borderRadius: {
              topLeft: 5,
              topRight: 5,
              bottomLeft: 0,
              bottomRight: 0,
            },
          },
        ],
      };

    case "90d":
      return {
        labels: [
          "W1",
          "W2",
          "W3",
          "W4",
          "W5",
          "W6",
          "W7",
          "W8",
          "W9",
          "W10",
          "W11",
          "W12",
        ],
        datasets: [
          {
            label: "Conversion",
            data: [15, 18, 22, 12, 25, 28, 20, 15, 18, 10, 8, 5],
            backgroundColor: "#1DC267",
            borderWidth: 0,
            borderRadius: {
              topLeft: 0,
              topRight: 0,
              bottomLeft: 5,
              bottomRight: 5,
            },
          },
          {
            label: "Open",
            data: [65, 68, 72, 58, 75, 32, 65, 62, 58, 45, 42, 38],
            backgroundColor: "#2285E2",
            borderColor: "#FFFFFF",
            borderWidth: {
              top: 0,
              bottom: 2,
            },
            borderRadius: {
              topLeft: 5,
              topRight: 5,
              bottomLeft: 0,
              bottomRight: 0,
            },
          },
        ],
      };

    default:
      return null;
  }
};

const OverviewChart = ({ range = "30d" }) => {
  const data = useMemo(() => getChartDataByRange(range), [range]);
  return <Chart type="bar" data={data} options={defaultChartOptions} />;
};

export default OverviewChart;
