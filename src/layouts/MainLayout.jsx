import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function MainLayout({ children, searchPlaceholder }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Navbar searchPlaceholder={searchPlaceholder} />
        <main className="pt-14 min-h-screen">
          <div className="p-8">{children}</div>
        </main>
      </div>
    </div>
  );
}
