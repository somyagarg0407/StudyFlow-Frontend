export const pyqStats = {
  totalQuestions: 2450,
  growth: "+12%",
  highestYieldSubject: "Physics",
  accuracyPrediction: 84,
};

export const topicFrequency = [
  { topic: "Thermodynamics", count: 420, percentage: 100, color: "#2563EB" },
  { topic: "Organic Chemistry", count: 380, percentage: 90, color: "#2563EB" },
  { topic: "Calculus", count: 310, percentage: 74, color: "#6B7280" },
  { topic: "Electromagnetism", count: 250, percentage: 60, color: "#2563EB" },
  { topic: "Mechanics", count: 190, percentage: 45, color: "#D1D5DB" },
];

export const highPriority = [
  {
    label: "MUST DO",
    labelColor: "bg-blue-600",
    topic: "Thermodynamics",
    description: "Appears in 92% of past papers.",
    featured: true,
  },
  {
    label: "CRITICAL",
    labelColor: "bg-red-100 text-red-600",
    topic: "Organic Reactions",
    description: "High weightage, frequent long-form questions.",
    featured: false,
  },
];

export const mostRepeated = [
  {
    rank: 1,
    topic: "Newton's Laws of Motion",
    subtitle: "Physics • Mechanics",
    years: ["2023", "2022", "2020"],
  },
  {
    rank: 2,
    topic: "Integration Applications",
    subtitle: "Mathematics • Calculus",
    years: ["2023", "2021"],
  },
  {
    rank: 3,
    topic: "Chemical Bonding",
    subtitle: "Chemistry • Inorganic",
    years: ["2022", "2019"],
  },
  {
    rank: 4,
    topic: "Electromagnetic Induction",
    subtitle: "Physics • Electromagnetism",
    years: ["2023", "2022", "2021", "2019"],
  },
  {
    rank: 5,
    topic: "Probability & Statistics",
    subtitle: "Mathematics • Statistics",
    years: ["2023", "2020"],
  },
];
