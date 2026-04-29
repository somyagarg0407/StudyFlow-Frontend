import { useState } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import { Pencil, MessageSquare, CheckCircle, GraduationCap, Mail, Lock, LogOut, MoreVertical, Plus } from "lucide-react";

const tabs = ["My Notes", "My Comments", "My Activity"];

const myNotes = [
  { id: 1, title: "Advanced Calculus – Final Review", views: "1.2k views", subject: "Mathematics" },
  { id: 2, title: "Organic Chemistry Cheat Sheet", views: "3.4k views", subject: "Chemistry" },
  { id: 3, title: "Quantum Mechanics Summary", views: "876 views", subject: "Physics" },
];

export default function Profile() {
  const [activeTab, setActiveTab] = useState("My Notes");
  const [emailNotif, setEmailNotif] = useState(true);
  const [profileVisible, setProfileVisible] = useState(false);
  const [email, setEmail] = useState("alex.chen@scholarly.edu");
  const [editMode, setEditMode] = useState(false);

  return (
    <MainLayout>
      <div className="max-w-5xl">
        {/* Header */}
        <div className="mb-2">
          <h1 className="text-4xl font-extrabold text-gray-900">Your Sanctuary</h1>
          <p className="text-gray-500 mt-1">View your progress, and configure settings.</p>
        </div>

        {/* Profile Banner */}
        <div className="relative bg-gradient-to-br from-blue-50 to-indigo-100 rounded-2xl p-6 mb-6 overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full -translate-y-1/2 translate-x-1/2" />
          </div>
          <div className="relative flex items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-primary-dark flex items-center justify-center text-white text-2xl font-extrabold">
              A
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-extrabold text-gray-900">Alex Chen</h2>
              <p className="text-gray-500 text-sm">Computer Science, Semester 4 • Class of 2026</p>
              <div className="flex gap-2 mt-2">
                <span className="text-xs bg-white text-gray-700 px-2.5 py-0.5 rounded-full font-medium shadow-sm">Honor Roll</span>
                <span className="text-xs bg-primary-light text-primary px-2.5 py-0.5 rounded-full font-medium">Study Group Lead</span>
              </div>
            </div>
            <button
              onClick={() => setEditMode(!editMode)}
              className="flex items-center gap-2 px-4 py-2 bg-white text-gray-700 text-sm font-semibold rounded-xl shadow-sm hover:shadow-md transition"
            >
              <Pencil size={14} /> Edit Profile
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-4 gap-4 mb-6">
          <Card className="p-5">
            <p className="text-xs text-gray-400 mb-1">Notes Uploaded</p>
            <p className="text-3xl font-extrabold text-gray-900">42</p>
            <p className="text-xs text-green-500 font-medium mt-1">↑ 3 this week</p>
          </Card>
          <Card className="p-5">
            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center mb-2">
              <MessageSquare size={16} className="text-primary" />
            </div>
            <p className="text-xs text-gray-400">PYQs Contributed</p>
            <p className="text-3xl font-extrabold text-gray-900">18</p>
          </Card>
          <Card className="p-5">
            <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center mb-2">
              <CheckCircle size={16} className="text-gray-400" />
            </div>
            <p className="text-xs text-gray-400">Assignments Done</p>
            <p className="text-3xl font-extrabold text-gray-900">124</p>
          </Card>
          <div className="bg-primary rounded-2xl p-5 text-white">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mb-2">
              <GraduationCap size={16} className="text-white" />
            </div>
            <p className="text-xs text-blue-200">Study Progress</p>
            <p className="text-3xl font-extrabold">87%</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Left: Tabs & Content */}
          <div className="col-span-2">
            {/* Tabs */}
            <div className="flex gap-0 border-b border-gray-200 mb-5">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2.5 text-sm font-semibold transition border-b-2 ${
                    activeTab === tab ? "border-primary text-primary" : "border-transparent text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === "My Notes" && (
              <div className="space-y-3">
                {myNotes.map((note) => (
                  <div key={note.id} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-3 hover:shadow-sm transition">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm truncate">{note.title}</p>
                      <p className="text-xs text-gray-400">{note.subject} • {note.views}</p>
                    </div>
                    <button className="text-gray-300 hover:text-gray-500">
                      <MoreVertical size={16} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "My Comments" && (
              <div className="text-center py-12 text-gray-400">
                <MessageSquare size={32} className="mx-auto mb-3 opacity-30" />
                <p>No comments yet. Join the community discussion!</p>
              </div>
            )}

            {activeTab === "My Activity" && (
              <div className="text-center py-12 text-gray-400">
                <CheckCircle size={32} className="mx-auto mb-3 opacity-30" />
                <p>Activity timeline coming soon.</p>
              </div>
            )}
          </div>

          {/* Right: Settings */}
          <div>
            <Card className="p-5 space-y-4">
              <h2 className="font-bold text-gray-800">Settings</h2>

              {/* Email */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Email Address</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                  <Mail size={13} className="text-gray-400 flex-shrink-0" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 text-sm text-gray-700 outline-none bg-transparent"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-1">Password</label>
                <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2">
                  <Lock size={13} className="text-gray-400 flex-shrink-0" />
                  <input type="password" value="••••••••" readOnly className="flex-1 text-sm text-gray-700 outline-none bg-transparent" />
                </div>
                <button className="text-primary text-xs font-semibold mt-1 hover:underline">Change Password</button>
              </div>

              {/* Toggles */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Email Notifications</p>
                    <p className="text-xs text-gray-400">Weekly summaries &amp; alerts</p>
                  </div>
                  <button
                    onClick={() => setEmailNotif(!emailNotif)}
                    className={`relative w-10 h-5 rounded-full transition-colors ${emailNotif ? "bg-primary" : "bg-gray-200"}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${emailNotif ? "translate-x-5" : "translate-x-0.5"}`} />
                  </button>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-gray-700">Profile Visibility</p>
                    <p className="text-xs text-gray-400">Allow others to see my stats</p>
                  </div>
                  <button
                    onClick={() => setProfileVisible(!profileVisible)}
                    className={`relative w-10 h-5 rounded-full transition-colors ${profileVisible ? "bg-primary" : "bg-gray-200"}`}
                  >
                    <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${profileVisible ? "translate-x-5" : "translate-x-0.5"}`} />
                  </button>
                </div>
              </div>

              {/* Logout */}
              <button className="w-full py-2.5 border border-red-200 text-red-500 text-sm font-semibold rounded-xl hover:bg-red-50 transition flex items-center justify-center gap-2">
                <LogOut size={15} /> Logout
              </button>
            </Card>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
