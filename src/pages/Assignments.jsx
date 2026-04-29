import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Button from "../components/Button";
import { Plus, Search, Clock, Calendar, CheckCircle, MoreVertical, RotateCcw, AlertCircle, X } from "lucide-react";
import { assignments as initialAssignments, subjects } from "../data/assignments";

export default function Assignments() {
  const [tasks, setTasks] = useState(initialAssignments);
  const [activeSubject, setActiveSubject] = useState("All Subjects");
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newTask, setNewTask] = useState({ subject: "", title: "", dueDate: "", dueType: "normal" });

  const filtered = tasks.filter((t) => {
    const matchSubject = activeSubject === "All Subjects" || t.subject === activeSubject;
    const matchSearch = t.title.toLowerCase().includes(search.toLowerCase()) || t.subject.toLowerCase().includes(search.toLowerCase());
    return matchSubject && matchSearch;
  });

  const markCompleted = (id) => {
    setTasks((prev) =>
      prev.map((t) => t.id === id ? { ...t, status: "completed", dueDate: `Completed ${new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}`, dueType: "completed" } : t)
    );
  };

  const undoComplete = (id) => {
    setTasks((prev) => prev.map((t) => t.id === id ? { ...t, status: "pending", dueDate: "Due Soon", dueType: "normal" } : t));
  };

  const addTask = () => {
    if (!newTask.title || !newTask.subject) return;
    setTasks([{ id: Date.now(), ...newTask, status: "pending", color: "#3B82F6" }, ...tasks]);
    setNewTask({ subject: "", title: "", dueDate: "", dueType: "normal" });
    setShowModal(false);
  };

  const pending = filtered.filter((t) => t.status !== "completed");
  const completed = filtered.filter((t) => t.status === "completed");

  return (
    <MainLayout>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Assignments</h1>
          <p className="text-gray-500 mt-1">Manage your tasks and keep your focus flowing.</p>
        </div>
        <Button variant="primary" size="lg" icon={Plus} onClick={() => setShowModal(true)}>
          Add New Assignment
        </Button>
      </div>

      {/* Filters + Search */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-2xl p-1 shadow-sm">
          {subjects.map((s) => (
            <button
              key={s}
              onClick={() => setActiveSubject(s)}
              className={`px-4 py-1.5 rounded-xl text-sm font-medium transition-all ${
                activeSubject === s ? "bg-primary-light text-primary font-semibold" : "text-gray-500 hover:text-gray-800"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="pl-8 pr-4 py-2 rounded-xl border border-gray-200 bg-white text-sm text-gray-700 w-56 outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-3 max-w-4xl">
        {pending.map((task) => (
          <TaskCard key={task.id} task={task} onMarkComplete={markCompleted} />
        ))}
        {completed.map((task) => (
          <CompletedCard key={task.id} task={task} onUndo={undoComplete} />
        ))}
        {filtered.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <CheckCircle size={40} className="mx-auto mb-3 opacity-30" />
            <p className="font-medium">No tasks found</p>
          </div>
        )}
        {filtered.length > 0 && (
          <p className="text-center text-gray-400 text-sm pt-4">
            You've reached the end of your list. Time to focus 🎯
          </p>
        )}
      </div>

      {/* Add Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl shadow-xl p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-800 text-lg">Add New Assignment</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-3">
              <input
                placeholder="Assignment title"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                placeholder="Subject (e.g. Mathematics)"
                value={newTask.subject}
                onChange={(e) => setNewTask({ ...newTask, subject: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <input
                placeholder="Due date (e.g. Due Friday, Oct 24)"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/30"
              />
              <select
                value={newTask.dueType}
                onChange={(e) => setNewTask({ ...newTask, dueType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/30 bg-white"
              >
                <option value="urgent">Urgent</option>
                <option value="soon">Due Soon</option>
                <option value="normal">Normal</option>
              </select>
              <div className="flex gap-2 pt-2">
                <Button variant="ghost" className="flex-1 justify-center" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button variant="primary" className="flex-1 justify-center" onClick={addTask}>Add Task</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </MainLayout>
  );
}

function TaskCard({ task, onMarkComplete }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex hover:shadow-md transition-shadow">
      <div className="w-1 flex-shrink-0" style={{ backgroundColor: task.color }} />
      <div className="flex-1 flex items-center gap-4 px-5 py-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            {task.dueType === "urgent" && (
              <Badge variant="urgent">URGENT</Badge>
            )}
            <span className="text-xs text-gray-400 font-medium">{task.subject}</span>
          </div>
          <h3 className="font-bold text-gray-800 text-base">{task.title}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            {task.dueType === "urgent" && <AlertCircle size={13} className="text-red-500" />}
            {task.dueType === "soon" && <Clock size={13} className="text-blue-400" />}
            {task.dueType === "normal" && <Calendar size={13} className="text-gray-400" />}
            <span className={`text-xs font-medium ${task.dueType === "urgent" ? "text-red-500" : task.dueType === "soon" ? "text-blue-500" : "text-gray-400"}`}>
              {task.dueDate}
            </span>
          </div>
        </div>
        <button
          onClick={() => onMarkComplete(task.id)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-primary/30 text-primary text-sm font-semibold hover:bg-primary-light transition"
        >
          <CheckCircle size={15} />
          Mark Completed
        </button>
        <button className="text-gray-300 hover:text-gray-500 ml-1">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}

function CompletedCard({ task, onUndo }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex opacity-60">
      <div className="w-1 flex-shrink-0 bg-gray-200" />
      <div className="flex-1 flex items-center gap-4 px-5 py-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-xs text-gray-400 font-medium">{task.subject}</span>
            <Badge variant="completed">COMPLETED</Badge>
          </div>
          <h3 className="font-medium text-gray-400 text-base line-through">{task.title}</h3>
          <div className="flex items-center gap-1.5 mt-1">
            <CheckCircle size={13} className="text-gray-400" />
            <span className="text-xs text-gray-400">{task.dueDate}</span>
          </div>
        </div>
        <button onClick={() => onUndo(task.id)} className="text-gray-400 hover:text-gray-600 transition">
          <RotateCcw size={18} />
        </button>
        <button className="text-gray-300 hover:text-gray-500">
          <MoreVertical size={18} />
        </button>
      </div>
    </div>
  );
}
