import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import Button from "../components/Button";
import { Calendar, Plus, X, Sparkles, ChevronRight, Flame, HelpCircle } from "lucide-react";

const initialPlan = [
  {
    day: 1,
    title: "Calculus Foundations",
    subject: "Advanced Mathematics",
    hours: "2.5 hours focus",
    topics: ["Limits & Continuity", "Derivatives"],
    isToday: true,
  },
  {
    day: 2,
    title: "Kinematics",
    subject: "Physics",
    hours: "3 hours focus",
    topics: ["Motion in 1D", "Projectiles"],
    isToday: false,
  },
  {
    day: 3,
    title: "Organic Mechanisms",
    subject: "Chemistry",
    hours: "2 hours focus",
    topics: ["Nucleophilic Substitution", "Elimination"],
    isToday: false,
  },
  {
    day: 4,
    title: "Integration Techniques",
    subject: "Advanced Mathematics",
    hours: "3 hours focus",
    topics: ["By Parts", "Partial Fractions"],
    isToday: false,
  },
];

const highPriority = [
  { topic: "Integration Techniques", subtitle: "Math • Highly tested" },
  { topic: "Newton's Laws", subtitle: "Physics • Core concept" },
];

export default function StudyPlanner() {
  const [targetDate, setTargetDate] = useState("");
  const [subjects, setSubjects] = useState(["Advanced Mathematics", "Physics"]);
  const [subjectInput, setSubjectInput] = useState("");
  const [plan, setPlan] = useState(initialPlan);
  const [generated, setGenerated] = useState(true);
  const [generating, setGenerating] = useState(false);

  const removeSubject = (s) => setSubjects(subjects.filter((x) => x !== s));

  const addSubject = () => {
    if (subjectInput.trim() && !subjects.includes(subjectInput.trim())) {
      setSubjects([...subjects, subjectInput.trim()]);
      setSubjectInput("");
    }
  };

  const generatePlan = () => {
    if (!targetDate || subjects.length === 0) return;
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 1500);
  };

  return (
    <MainLayout searchPlaceholder="Search notes, subjects...">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-extrabold text-gray-900">Study Planner</h1>
        <p className="text-gray-500 mt-1">Design your focused path to success. Configure your target dates and subjects below.</p>
      </div>

      {/* Plan Generation */}
      <Card className="p-6 mb-6">
        <h2 className="font-bold text-gray-800 text-lg mb-4">Plan Generation</h2>
        <div className="flex items-end gap-4 flex-wrap">
          {/* Date */}
          <div>
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Target Exam Date</label>
            <div className="relative">
              <Calendar size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                className="pl-9 pr-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary bg-white w-44 transition"
              />
            </div>
          </div>

          {/* Subjects */}
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-semibold text-gray-500 mb-1.5">Focus Subjects</label>
            <div className="flex flex-wrap items-center gap-2">
              {subjects.map((s) => (
                <span key={s} className="flex items-center gap-1.5 bg-primary text-white text-sm px-3 py-1.5 rounded-full font-medium">
                  {s}
                  <button onClick={() => removeSubject(s)} className="hover:opacity-70">
                    <X size={12} />
                  </button>
                </span>
              ))}
              <div className="flex items-center gap-1">
                <input
                  type="text"
                  value={subjectInput}
                  onChange={(e) => setSubjectInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && addSubject()}
                  placeholder="Add subject..."
                  className="border border-dashed border-gray-300 rounded-full px-3 py-1.5 text-sm text-gray-600 outline-none focus:border-primary w-32 transition"
                />
                <button
                  onClick={addSubject}
                  className="w-7 h-7 border border-dashed border-gray-300 rounded-full flex items-center justify-center text-gray-400 hover:border-primary hover:text-primary transition"
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Generate */}
          <Button
            variant="primary"
            size="lg"
            icon={Sparkles}
            onClick={generatePlan}
            disabled={generating}
            className="flex-shrink-0"
          >
            {generating ? "Generating..." : "Generate Plan"}
          </Button>
        </div>
      </Card>

      {generated && (
        <div className="grid grid-cols-3 gap-6">
          {/* Plan Timeline */}
          <div className="col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-lg">Your Path</h2>
              <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full font-medium">Week 1 of 4</span>
            </div>
            <div className="space-y-3">
              {plan.map((item) => (
                <div key={item.day} className="flex gap-4 items-start">
                  {/* Step indicator */}
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 mt-1 ${
                    item.isToday ? "bg-primary text-white" : "bg-gray-100 text-gray-500"
                  }`}>
                    {item.day}
                  </div>
                  {/* Content */}
                  <div className={`flex-1 rounded-2xl p-4 border transition ${
                    item.isToday ? "border-primary/30 bg-white shadow-sm" : "border-gray-100 bg-white"
                  }`}>
                    <div className="flex items-center justify-between mb-1">
                      <h3 className={`font-bold text-base ${item.isToday ? "text-primary" : "text-gray-800"}`}>
                        Day {item.day}: {item.title}
                      </h3>
                      {item.isToday && (
                        <span className="text-xs bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded-lg font-medium">
                          Today
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-2">{item.subject} • {item.hours}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.topics.map((t) => (
                        <span key={t} className="flex items-center gap-1 text-xs text-gray-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* High Priority */}
            <Card className="p-4">
              <h3 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
                <Flame size={16} className="text-red-500" /> High Priority
              </h3>
              <div className="space-y-2">
                {highPriority.map((item) => (
                  <button
                    key={item.topic}
                    className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 transition text-left"
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <div className="w-0.5 h-8 bg-red-400 rounded-full flex-shrink-0" />
                        <div>
                          <p className="text-sm font-semibold text-gray-800">{item.topic}</p>
                          <p className="text-xs text-gray-400">{item.subtitle}</p>
                        </div>
                      </div>
                    </div>
                    <ChevronRight size={16} className="text-gray-300" />
                  </button>
                ))}
              </div>
            </Card>

            {/* Mock Test */}
            <div className="bg-gray-900 rounded-2xl p-5 text-white">
              <div className="w-10 h-10 bg-gray-800 rounded-xl flex items-center justify-center mb-3">
                <HelpCircle size={20} className="text-gray-400" />
              </div>
              <h3 className="font-bold text-base mb-1">Test Your Readiness</h3>
              <p className="text-xs text-gray-400 mb-4">
                Evaluate your progress with a comprehensive simulation.
              </p>
              <button className="w-full py-2.5 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-xl transition">
                Start Mock Test
              </button>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}
