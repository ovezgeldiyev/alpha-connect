import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const ChannelChart = ({ data = null, options = null }) => {
  const defaultChartData = {
    labels: ["Email", "LinkedIn", "Automation Triggers"],
    datasets: [
      {
        data: [62, 25, 13],
        backgroundColor: ["#2285E2", "#1DC267", "#F58C54"],
        borderWidth: 3,
        cutout: "70%",
      },
    ],
  };

  const defaultChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    rotation: -160,
    circumference: 360,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            return `${context.label}: ${context.parsed}%`;
          },
        },
        backgroundColor: "rgba(0, 0, 0, 0.7)",
        titleColor: "#fff",
        bodyColor: "#fff",
        padding: 12,
        cornerRadius: 6,
      },
    },
    cutout: "70%",
  };

  const chartOptions = options
    ? { ...defaultChartOptions, ...options }
    : defaultChartOptions;

  const chartData = data ? { ...defaultChartData, ...data } : defaultChartData;

  return <Doughnut data={chartData} options={chartOptions} />;
};

export default ChannelChart;
