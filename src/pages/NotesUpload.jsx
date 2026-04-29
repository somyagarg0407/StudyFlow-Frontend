import { useState, useRef } from "react";
import MainLayout from "../layouts/MainLayout";
import Card from "../components/Card";
import Button from "../components/Button";
import { CloudUpload, FileText, Image, CheckCircle, X, ChevronDown, Tag } from "lucide-react";

const recentUploads = [
  { id: 1, name: "Advanced_Calculus_Ch4_Notes.pdf", size: "2.4 MB", time: "Just now", type: "pdf", status: "success" },
  { id: 2, name: "Whiteboard_Lecture_Snaps.jpg", size: "4.1 MB", time: "2 mins ago", type: "image", status: "success" },
];

export default function NotesUpload() {
  const [isDragOver, setIsDragOver] = useState(false);
  const [files, setFiles] = useState(recentUploads);
  const [subject, setSubject] = useState("");
  const [semester, setSemester] = useState("");
  const [tags, setTags] = useState(["Midterms", "Chapter 4"]);
  const [tagInput, setTagInput] = useState("");
  const fileInputRef = useRef(null);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const dropped = Array.from(e.dataTransfer.files);
    addFiles(dropped);
  };

  const addFiles = (newFiles) => {
    const mapped = newFiles.map((f, i) => ({
      id: Date.now() + i,
      name: f.name,
      size: `${(f.size / 1024 / 1024).toFixed(1)} MB`,
      time: "Just now",
      type: f.type.includes("pdf") ? "pdf" : "image",
      status: "success",
    }));
    setFiles((prev) => [...mapped, ...prev]);
  };

  const removeTag = (tag) => setTags(tags.filter((t) => t !== tag));
  const handleTagKeyDown = (e) => {
    if (e.key === "Enter" && tagInput.trim()) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  return (
    <MainLayout>
      <div className="max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold text-gray-900">Upload Notes</h1>
          <p className="text-gray-500 mt-1">
            Add your latest study materials to the sanctuary. We'll organize them and make them searchable.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {/* Upload Zone */}
          <div className="col-span-2 space-y-5">
            <div
              onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
              onDragLeave={() => setIsDragOver(false)}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center text-center transition-all cursor-pointer ${
                isDragOver ? "border-primary bg-blue-50" : "border-gray-200 bg-white hover:border-primary/50 hover:bg-blue-50/30"
              }`}
              onClick={() => fileInputRef.current.click()}
            >
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-4">
                <CloudUpload size={32} className="text-primary" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">Drag &amp; drop files here</h3>
              <p className="text-gray-400 text-sm mt-1">Support for PDF, JPG, PNG, and DOCX files up to 50MB.</p>
              <Button variant="primary" size="lg" className="mt-5" onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}>
                Browse Files
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.jpg,.jpeg,.png,.docx"
                className="hidden"
                onChange={(e) => addFiles(Array.from(e.target.files))}
              />
            </div>

            {/* Recent Uploads */}
            {files.length > 0 && (
              <div>
                <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Recent Uploads</h2>
                <Card className="divide-y divide-gray-50">
                  {files.map((f) => (
                    <div key={f.id} className="flex items-center gap-3 p-4">
                      <div className="w-9 h-9 rounded-xl bg-red-50 flex items-center justify-center flex-shrink-0">
                        {f.type === "pdf"
                          ? <FileText size={16} className="text-red-500" />
                          : <Image size={16} className="text-blue-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 truncate">{f.name}</p>
                        <p className="text-xs text-gray-400">{f.size} • {f.time}</p>
                      </div>
                      {f.status === "success" && (
                        <span className="flex items-center gap-1 text-xs text-primary font-semibold">
                          <CheckCircle size={14} className="text-primary" />
                          Success
                        </span>
                      )}
                    </div>
                  ))}
                </Card>
              </div>
            )}
          </div>

          {/* Details Panel */}
          <div className="space-y-5">
            <Card className="p-5 space-y-4">
              <h2 className="font-bold text-gray-800 text-base">Details</h2>

              {/* Subject */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Subject</label>
                <div className="relative">
                  <FileText size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Mathematics, Biology"
                    className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>
              </div>

              {/* Semester */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Semester</label>
                <div className="relative">
                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary appearance-none transition bg-white"
                  >
                    <option value="">Select Semester</option>
                    {[1,2,3,4,5,6,7,8].map(n => (
                      <option key={n} value={n}>Semester {n}</option>
                    ))}
                  </select>
                  <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">Tags</label>
                <div className="relative">
                  <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={handleTagKeyDown}
                    placeholder="Add tags separated by comma"
                    className="w-full pl-8 pr-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition"
                  />
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {tags.map((tag) => (
                      <span key={tag} className="inline-flex items-center gap-1 bg-blue-50 text-primary text-xs px-2.5 py-1 rounded-full font-medium">
                        {tag}
                        <button onClick={() => removeTag(tag)}><X size={10} /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </Card>

            {/* Process Button */}
            <Button variant="primary" size="lg" className="w-full justify-center" icon={CloudUpload}>
              Process Files
            </Button>
            <p className="text-xs text-gray-400 text-center">By uploading, you agree to our fair use policy.</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
