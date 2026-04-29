export const dashboardStats = [
  { label: "Notes Uploaded", value: 42, icon: "FileText" },
  { label: "PYQs Analyzed", value: 15, icon: "TrendingUp" },
  { label: "Assignments Pending", value: 3, icon: "ClipboardList", alert: true },
];

export const recentActivity = [
  { id: 1, type: "upload", title: "Uploaded Calculus Notes", subtitle: "Math 201 • 2 hours ago", icon: "FileText" },
  { id: 2, type: "assignment", title: "Completed Biology Assignment", subtitle: "Bio 101 • Yesterday", icon: "CheckCircle" },
  { id: 3, type: "pyq", title: "Reviewed Physics 2022 PYQ", subtitle: "Physics 301 • 2 days ago", icon: "BarChart2" },
];

export const focusItems = [
  {
    id: 1,
    type: "urgent",
    label: "DUE TOMORROW",
    title: "History Essay Draft",
    description: "Complete the rough draft for the Renaissance period essay.",
    action: "Open Editor",
  },
  {
    id: 2,
    type: "insight",
    label: "Insight Ready",
    title: "",
    description: "We've generated new insights based on your recent PYQ uploads.",
    action: "View PYÉ Insights",
    link: "/pyq-analysis",
  },
];
