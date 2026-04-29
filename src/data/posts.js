export const posts = [
  {
    id: 1,
    author: "Sarah Chen",
    avatar: "SC",
    avatarColor: "#7C3AED",
    timeAgo: "2 hours ago",
    subject: "Computer Science",
    title: "Struggling with Big O Notation in Data Structures",
    content:
      "Can anyone explain the difference between O(n log n) and O(n^2) with a practical example? I'm having trouble visualizing when merge sort is actually better than bubble sort for smaller datasets.",
    tags: ["Algorithms", "Help Needed"],
    likes: 24,
    comments: [
      {
        id: 1,
        author: "Marcus Johnson",
        avatar: "MJ",
        avatarColor: "#059669",
        timeAgo: "1 hr ago",
        content:
          "Think of O(n^2) like checking every book in a library against every other book. O(n log n) is like sorting them into halves, then halves again. I've linked a great visualizer below!",
      },
    ],
    commentCount: 8,
    saved: false,
  },
  {
    id: 2,
    author: "Priya Sharma",
    avatar: "PS",
    avatarColor: "#DB2777",
    timeAgo: "5 hours ago",
    subject: "Mathematics",
    title: "Integration by Parts – When do you use it?",
    content:
      "I always get confused on when to apply integration by parts vs substitution. Any tips on choosing the right technique?",
    tags: ["Calculus", "Exam Prep"],
    likes: 18,
    comments: [],
    commentCount: 5,
    saved: true,
  },
  {
    id: 3,
    author: "James Liu",
    avatar: "JL",
    avatarColor: "#D97706",
    timeAgo: "Yesterday",
    subject: "Physics",
    title: "Sharing my Thermodynamics cheat sheet – Finals Prep",
    content:
      "Hey everyone! I've compiled all the key formulas and concepts for Thermodynamics. Check the attached PDF. Hope it helps for finals!",
    tags: ["#FinalPrep2023", "Thermodynamics", "Resource"],
    likes: 67,
    comments: [],
    commentCount: 14,
    saved: false,
  },
];

export const trendingTopics = [
  { tag: "#FinalPrep2023", posts: "1.2k posts" },
  { tag: "#MachineLearning", posts: "856 posts" },
  { tag: "#QuantumPhysics", posts: "543 posts" },
  { tag: "#CalculusTips", posts: "312 posts" },
];
