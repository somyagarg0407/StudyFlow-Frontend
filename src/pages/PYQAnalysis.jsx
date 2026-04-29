import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import { SlidersHorizontal, Download, FlaskConical, Target } from "lucide-react";
import { pyqStats, topicFrequency, highPriority, mostRepeated } from "../data/pyqs";

export default function PYQAnalysis() {
  return (
    <MainLayout searchPlaceholder="Search topics...">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">PYQ Analysis</h1>
          <p className="text-gray-500 mt-1 max-w-lg">
            Uncover patterns and prioritize your study sessions based on historical data.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition">
            <SlidersHorizontal size={15} /> Filter Year
          </button>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-blue-700 transition shadow-sm">
            <Download size={15} /> Export Report
          </button>
        </div>
      </div>

      {/* Top stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <Card className="p-5">
          <p className="text-sm text-gray-500 mb-1">Total Questions</p>
          <div className="flex items-end gap-3">
            <span className="text-4xl font-extrabold text-gray-900">{pyqStats.totalQuestions.toLocaleString()}</span>
            <span className="text-sm font-semibold text-green-500 mb-1 flex items-center gap-1">
              ↗ {pyqStats.growth}
            </span>
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-gray-500 mb-1">Highest Yield Subject</p>
          <div className="flex items-center justify-between">
            <span className="text-4xl font-extrabold text-gray-900">{pyqStats.highestYieldSubject}</span>
            <FlaskConical size={24} className="text-blue-300" />
          </div>
        </Card>
        <Card className="p-5">
          <p className="text-sm text-gray-500 mb-1">Accuracy Prediction</p>
          <div className="flex items-center justify-between">
            <span className="text-4xl font-extrabold text-gray-900">{pyqStats.accuracyPrediction}%</span>
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
              <Target size={18} className="text-gray-500" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-6">
        {/* Topic Frequency */}
        <Card className="col-span-2 p-5">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-gray-900 text-lg">Topic Frequency</h2>
            <button className="text-primary text-sm font-semibold hover:underline">View Full Chart</button>
          </div>
          <div className="space-y-4">
            {topicFrequency.map((item) => (
              <div key={item.topic}>
                <div className="flex justify-between text-sm mb-1.5">
                  <span className="font-medium text-gray-700">{item.topic}</span>
                  <span className="text-gray-400 text-xs">{item.count} é s</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-2.5">
                  <div
                    className="h-2.5 rounded-full transition-all duration-700"
                    style={{ width: `${item.percentage}%`, backgroundColor: item.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* High Priority */}
        <div>
          <h2 className="font-bold text-gray-900 text-lg mb-4">High Priority</h2>
          <div className="space-y-3">
            {highPriority.map((item, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-4 ${item.featured ? "bg-primary text-white" : "bg-white border border-gray-100 shadow-sm"}`}
              >
                <span
                  className={`inline-block text-xs font-bold px-2.5 py-0.5 rounded-full mb-2 ${
                    item.featured ? "bg-blue-500 text-white" : "bg-red-100 text-red-600"
                  }`}
                >
                  {item.label}
                </span>
                <h3 className={`font-bold text-base ${item.featured ? "text-white" : "text-gray-800"}`}>
                  {item.topic}
                </h3>
                <p className={`text-xs mt-1 ${item.featured ? "text-blue-200" : "text-gray-500"}`}>
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Most Repeated Topics */}
      <Card className="p-5">
        <h2 className="font-bold text-gray-900 text-lg mb-5">Most Repeated Topics</h2>
        <div className="space-y-3">
          {mostRepeated.map((item) => (
            <div key={item.rank} className="flex items-center gap-4 py-2">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-bold text-gray-500 flex-shrink-0">
                {item.rank}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm">{item.topic}</p>
                <p className="text-xs text-gray-400">{item.subtitle}</p>
              </div>
              <div className="flex gap-1.5 flex-wrap justify-end">
                {item.years.map((y) => (
                  <span key={y} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-lg font-medium">
                    {y}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </MainLayout>
  );
}
