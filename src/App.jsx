import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import NotesUpload from "./pages/NotesUpload";
import GoogleClassroom from "./pages/GoogleClassroom";
import Assignments from "./pages/Assignments";
import PYQAnalysis from "./pages/PYQAnalysis";
import StudyPlanner from "./pages/StudyPlanner";
import Flashcards from "./pages/Flashcards";
import Community from "./pages/Community";
import Profile from "./pages/Profile";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/notes" element={<NotesUpload />} />
        <Route path="/classroom" element={<GoogleClassroom />} />
        <Route path="/assignments" element={<Assignments />} />
        <Route path="/pyq-analysis" element={<PYQAnalysis />} />
        <Route path="/study-planner" element={<StudyPlanner />} />
        <Route path="/flashcards" element={<Flashcards />} />
        <Route path="/community" element={<Community />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
