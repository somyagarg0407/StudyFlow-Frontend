import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import { School, ExternalLink, BookOpen, Users, Calendar } from "lucide-react";

const classes = [
  { id: 1, name: "Advanced Mathematics 401", teacher: "Prof. Ramanujan", students: 34, color: "#2563EB", upcoming: "Quiz on Integration – Tomorrow" },
  { id: 2, name: "Quantum Physics 301", teacher: "Dr. Heisenberg", students: 28, color: "#7C3AED", upcoming: "Lab Report Due – Friday" },
  { id: 3, name: "Organic Chemistry 202", teacher: "Prof. Curie", students: 42, color: "#059669", upcoming: "Mechanism Practice – Monday" },
  { id: 4, name: "World Literature 101", teacher: "Ms. Austen", students: 31, color: "#D97706", upcoming: "Essay Draft – Oct 28" },
];

export default function GoogleClassroom() {
  return (
    <MainLayout>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900">Google Classroom</h1>
          <p className="text-gray-500 mt-1">Access your classes, assignments, and materials.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 text-gray-700 text-sm font-semibold rounded-xl hover:shadow-sm transition">
          <ExternalLink size={15} /> Open Google Classroom
        </button>
      </div>

      <div className="grid grid-cols-2 gap-5">
        {classes.map((cls) => (
          <Card key={cls.id} className="p-5 hover:shadow-md transition-shadow cursor-pointer overflow-hidden relative">
            <div className="absolute top-0 left-0 right-0 h-1.5" style={{ backgroundColor: cls.color }} />
            <div className="pt-1">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: cls.color + "20" }}>
                  <School size={18} style={{ color: cls.color }} />
                </div>
                <ExternalLink size={14} className="text-gray-300" />
              </div>
              <h3 className="font-bold text-gray-800 text-base mb-1">{cls.name}</h3>
              <p className="text-sm text-gray-500 mb-3">{cls.teacher}</p>
              <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                <span className="flex items-center gap-1"><Users size={12} /> {cls.students} students</span>
                <span className="flex items-center gap-1"><BookOpen size={12} /> Active</span>
              </div>
              <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl px-3 py-2">
                <Calendar size={12} className="text-amber-500 flex-shrink-0" />
                <p className="text-xs text-amber-700 font-medium">{cls.upcoming}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </MainLayout>
  );
}
