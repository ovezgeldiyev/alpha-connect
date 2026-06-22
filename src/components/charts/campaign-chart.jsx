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

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
);

const CampaignChart = ({ data = null, options = null }) => {
  const defaultChartData = {
    labels: ["6am", "8am", "10am", "12pm", "2pm", "4pm", "6pm", "8pm", "10pm"],
    datasets: [
      {
        label: "Open",
        data: [40, 50, 70, 70, 90, 81, 98, 80, 90],
        borderColor: "#2285E2",
        backgroundColor: "#2285E2",
        tension: 0,
        fill: false,
        pointRadius: 3,
        pointBackgroundColor: "#2285E2",
        pointHoverRadius: 6,
        borderWidth: 2,
      },
      {
        label: "Click",
        data: [30, 40, 60, 60, 70, 71, 91, 61, 71],
        borderColor: "#1DC267",
        backgroundColor: "#1DC267",
        tension: 0,
        fill: false,
        pointRadius: 3,
        pointBackgroundColor: "#1DC267",
        pointHoverRadius: 6,
        borderWidth: 2,
      },
      {
        label: "Conversion",
        data: [20, 30, 40, 50, 50, 60, 60, 30, 40],
        borderColor: "#F58C54",
        backgroundColor: "#F58C54",
        tension: 0,
        fill: false,
        pointRadius: 3,
        pointBackgroundColor: "#F58C54",
        pointHoverRadius: 6,
        borderWidth: 2,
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
            return `${context.dataset.label}: ${context.parsed.y}%`;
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
        },
      },
      y: {
        beginAtZero: true,
        min: 0,
        max: 100,
        grid: {
          color: "#EEE7E6",
          drawBorder: false,
        },
        ticks: {
          color: "#574E4C",
          font: {
            size: 12,
          },
          stepSize: 10,
          callback: function (value) {
            return value + "%";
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
        tension: 0,
      },
    },
  };

  const chartOptions = options
    ? { ...defaultChartOptions, ...options }
    : defaultChartOptions;

  const chartData = data ? { ...defaultChartData, ...data } : defaultChartData;

  return <Line data={chartData} options={chartOptions} />;
};

export default CampaignChart;
