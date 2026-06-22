import React from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const AudienceChart = ({ data = null, options = null }) => {
  const defaultChartData = {
    labels: ["Dormant",  "Loyal", "Engaged",  "New Leads"],
    datasets: [
      {
        data: [28, 15, 35, 22],
        backgroundColor: ["#1DC267", "#F58C54" , "#865AE0", "#2285E2"],
        borderWidth: 3,
        borderColor: "#FFFFFF",
        cutout: "70%",
      },
    ],
  };

  const defaultChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    rotation:70,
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

export default AudienceChart;
