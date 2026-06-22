import React from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const DashChart = ({ data = null, options = null }) => {
  const defaultChartData = {
    labels: ["1", "5", "10", "15", "20", "25", "30"],
    datasets: [
      {
        label: "Sent",
        data: [300, 3200, 1500, 2800, 2100, 3800, 1250],
        borderColor: "#13AE6B",
        backgroundColor: "#13AE6B",
        borderWidth: 2,
        tension: 0.4,
        fill: false,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBackgroundColor: "#13AE6B",
      },
      {
        label: "Open",
        data: [1650, 2800, 3200, 1900, 3500, 2900, 1800],
        borderColor: "#E26725",
        backgroundColor: "#E26725",
        borderWidth: 2,
        tension: 0.4,
        fill: false,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBackgroundColor: "#E26725",
      },
      {
        label: "Reply",
        data: [650, 1200, 850, 750, 900, 1250, 450],
        borderColor: "#2285E2",
        backgroundColor: "#2285E2",
        borderWidth: 2,
        tension: 0.4,
        fill: false,
        pointRadius: 0,
        pointHoverRadius: 6,
        pointBackgroundColor: "#2285E2",
      },
    ],
  };

  const defaultChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        mode: "index",
        intersect: false,
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 12,
        cornerRadius: 6,
        callbacks: {
          label: function (context) {
            return `${context.dataset.label}: ${context.parsed.y}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false,
        },
        ticks: {
          color: "#574E4C",
          font: {
            size: 12,
          },
          padding: 8,
        },
      },
      y: {
        beginAtZero: true,
        min: 0,
        max: 4000,
        grid: {
          color: "#EEE7E6",
          drawBorder: false,
          borderDash: [3, 3],
        },
        ticks: {
          color: "#574E4C",
          font: {
            size: 12,
          },
          stepSize: 500,
          count: 9,
          callback: function (value) {
            return value;
          },
        },
        border: {
          display: false,
        },
      },
    },
    interaction: {
      intersect: false,
      mode: "index",
    },
    elements: {
      line: {
        tension: 0.4,
        borderDash: [],
      },
      point: {
        hoverRadius: 6,
        hoverBorderWidth: 2,
      },
    },
  };

  const chartOptions = options
    ? { ...defaultChartOptions, ...options }
    : defaultChartOptions;

  const chartData = data ? { ...defaultChartData, ...data } : defaultChartData;

  return <Line data={chartData} options={chartOptions} />;
};

export default DashChart;
