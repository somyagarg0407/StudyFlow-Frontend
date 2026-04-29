import { useState } from "react";
import { useNavigate } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import Button from "../components/Button";
import {
  Upload, Play, FileText, CheckCircle, BarChart2,
  MoreVertical, ArrowRight, AlertTriangle, TrendingUp, ClipboardList,
} from "lucide-react";
import { recentActivity, focusItems } from "../data/dashboard";

const iconMap = { FileText, CheckCircle, BarChart2, TrendingUp };

export default function Dashboard() {
  const navigate = useNavigate();
  const [progress] = useState(75);

  return (
    <MainLayout searchPlaceholder="Search notes, subjects...">
      {/* Header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">
            Welcome back, Alex!
          </h1>
          <p className="text-gray-500 mt-1">
            Let's make today productive. You have{" "}
            <span className="text-primary font-semibold">3 pending assignments.</span>
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Button variant="primary" size="lg" icon={Upload} onClick={() => navigate("/notes")}>
            Upload Notes
          </Button>
          <button
            onClick={() => navigate("/study-planner")}
            className="flex items-center gap-2 text-sm text-primary font-medium hover:underline justify-center"
          >
            <Play size={13} className="fill-primary" />
            Start Study Plan
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {/* Notes Uploaded */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <div className="text-4xl font-extrabold text-gray-900">42</div>
            <div className="text-sm text-gray-500 mt-1">Notes Uploaded</div>
          </div>
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <FileText size={20} className="text-primary" />
          </div>
        </Card>
        {/* PYQs */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <div className="text-4xl font-extrabold text-gray-900">15</div>
            <div className="text-sm text-gray-500 mt-1">PYQs Analyzed</div>
          </div>
          <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
            <TrendingUp size={20} className="text-primary" />
          </div>
        </Card>
        {/* Assignments */}
        <Card className="p-5 flex items-center justify-between">
          <div>
            <div className="text-4xl font-extrabold text-red-500">3</div>
            <div className="text-sm text-gray-500 mt-1">Assignments Pending</div>
          </div>
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
            <ClipboardList size={20} className="text-red-500" />
          </div>
        </Card>
        {/* Study Progress */}
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="font-bold text-gray-800">Study Progress</span>
            <TrendingUp size={18} className="text-green-500" />
          </div>
          <div className="flex items-center gap-3">
            {/* Circular progress */}
            <div className="relative w-14 h-14">
              <svg className="w-14 h-14 -rotate-90" viewBox="0 0 56 56">
                <circle cx="28" cy="28" r="22" fill="none" stroke="#DBEAFE" strokeWidth="5" />
                <circle
                  cx="28" cy="28" r="22" fill="none"
                  stroke="#2563EB" strokeWidth="5"
                  strokeDasharray={`${2 * Math.PI * 22}`}
                  strokeDashoffset={`${2 * Math.PI * 22 * (1 - progress / 100)}`}
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-primary">
                {progress}%
              </span>
            </div>
            <div>
              <div className="text-xs text-gray-500">Weekly Goal</div>
              <div className="text-xs font-semibold text-green-600">On track!</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Activity + Focus Next */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Activity */}
        <div className="col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
          <Card className="divide-y divide-gray-50">
            {recentActivity.map((item) => {
              const Icon = iconMap[item.icon] || FileText;
              return (
                <div key={item.id} className="flex items-center gap-4 p-4 hover:bg-gray-50 transition rounded-2xl">
                  <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={16} className="text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 truncate">{item.title}</p>
                    <p className="text-xs text-gray-400">{item.subtitle}</p>
                  </div>
                  <button className="text-gray-300 hover:text-gray-500">
                    <MoreVertical size={16} />
                  </button>
                </div>
              );
            })}
            <div className="p-4">
              <button className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                View All Activity <ArrowRight size={14} />
              </button>
            </div>
          </Card>
        </div>

        {/* Focus Next */}
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Focus Next</h2>
          <div className="space-y-4">
            {/* Due Tomorrow */}
            <Card className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle size={14} className="text-red-500" />
                <span className="text-xs font-bold text-red-500 uppercase tracking-wide">
                  Due Tomorrow
                </span>
              </div>
              <h3 className="font-bold text-gray-800 text-base mb-1">History Essay Draft</h3>
              <p className="text-xs text-gray-500 mb-3">
                Complete the rough draft for the Renaissance period essay.
              </p>
              <button
                onClick={() => navigate("/assignments")}
                className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-semibold rounded-xl transition"
              >
                Open Editor
              </button>
            </Card>

            {/* Insight Ready */}
            <Card className="p-4">
              <h3 className="font-bold text-gray-800 text-sm mb-1">Insight Ready</h3>
              <p className="text-xs text-gray-500 mb-3">
                We've generated new insights based on your recent PYQ uploads.
              </p>
              <button
                onClick={() => navigate("/pyq-analysis")}
                className="text-primary text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all"
              >
                View PYÉ Insights <ArrowRight size={13} />
              </button>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
