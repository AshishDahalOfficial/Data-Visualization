const palette = {
  primary: "#1d4ed8",
  secondary: "#38bdf8",
  accent: "#f97316",
  success: "#22c55e",
  muted: "#94a3b8",
};

const gridColor = "rgba(148, 163, 184, 0.3)";

Chart.defaults.font.family = "Inter, Segoe UI, sans-serif";
Chart.defaults.color = "#334155";

const buildChart = (id, config) => {
  const canvas = document.getElementById(id);
  if (!canvas) return;
  // eslint-disable-next-line no-new
  new Chart(canvas, config);
};

buildChart("roiChart", {
  type: "bar",
  data: {
    labels: ["Baseline", "Optimized"],
    datasets: [
      {
        label: "ROI (%)",
        data: [100, 122],
        backgroundColor: [palette.muted, palette.primary],
        borderRadius: 8,
      },
      {
        label: "CPP Index",
        data: [100, 82],
        backgroundColor: ["#cbd5f5", palette.secondary],
        borderRadius: 8,
      },
    ],
  },
  options: {
    plugins: {
      legend: { position: "bottom" },
    },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: gridColor }, beginAtZero: true },
    },
  },
});

buildChart("nrxChart", {
  type: "radar",
  data: {
    labels: ["Call Frequency", "Call Quality", "Messaging", "Sampling", "Follow-up"],
    datasets: [
      {
        label: "Impact Score",
        data: [78, 85, 92, 88, 80],
        backgroundColor: "rgba(29, 78, 216, 0.18)",
        borderColor: palette.primary,
        pointBackgroundColor: palette.primary,
      },
    ],
  },
  options: {
    plugins: { legend: { display: false } },
    scales: {
      r: {
        grid: { color: gridColor },
        angleLines: { color: gridColor },
        suggestedMin: 60,
        suggestedMax: 100,
      },
    },
  },
});

buildChart("therapyChart", {
  type: "line",
  data: {
    labels: ["2019", "2020", "2021", "2022", "2023"],
    datasets: [
      {
        label: "SSRIs Share",
        data: [48, 52, 58, 63, 68],
        borderColor: palette.primary,
        backgroundColor: "rgba(29, 78, 216, 0.15)",
        tension: 0.35,
        fill: true,
      },
      {
        label: "TCAs Share",
        data: [52, 48, 42, 37, 32],
        borderColor: palette.accent,
        backgroundColor: "rgba(249, 115, 22, 0.15)",
        tension: 0.35,
        fill: true,
      },
    ],
  },
  options: {
    plugins: { legend: { position: "bottom" } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: gridColor }, min: 20, max: 80 },
    },
  },
});

buildChart("patientFlowChart", {
  type: "bar",
  data: {
    labels: ["Depression", "Diabetes", "Hypertension", "Respiratory"],
    datasets: [
      {
        label: "Average Visit Volume (Index)",
        data: [112, 95, 105, 88],
        backgroundColor: ["#60a5fa", "#818cf8", "#f472b6", "#fbbf24"],
        borderRadius: 10,
      },
    ],
  },
  options: {
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: gridColor }, beginAtZero: true },
    },
  },
});

buildChart("marketGrowthChart", {
  type: "doughnut",
  data: {
    labels: ["Targeted Therapies (8-10% CAGR)", "Overall Market (4-5% CAGR)"],
    datasets: [
      {
        data: [9, 4.5],
        backgroundColor: [palette.success, "#94a3b8"],
        borderWidth: 0,
      },
    ],
  },
  options: {
    plugins: { legend: { position: "bottom" } },
    cutout: "60%",
  },
});

buildChart("forecastChart", {
  type: "line",
  data: {
    labels: ["Q1", "Q2", "Q3", "Q4"],
    datasets: [
      {
        label: "Actual",
        data: [120, 135, 128, 150],
        borderColor: palette.accent,
        backgroundColor: "rgba(249, 115, 22, 0.12)",
        tension: 0.35,
        fill: true,
      },
      {
        label: "Forecast",
        data: [118, 132, 130, 148],
        borderColor: palette.primary,
        backgroundColor: "rgba(29, 78, 216, 0.12)",
        tension: 0.35,
        fill: true,
      },
    ],
  },
  options: {
    plugins: { legend: { position: "bottom" } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: gridColor }, beginAtZero: false },
    },
  },
});
