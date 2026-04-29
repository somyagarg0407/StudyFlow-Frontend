import { Bell, Settings, Search } from "lucide-react";

export default function Navbar({ searchPlaceholder = "Search..." }) {
  return (
    <header className="fixed top-0 left-64 right-0 h-14 bg-white border-b border-gray-100 flex items-center justify-between px-6 z-20 shadow-sm">
      {/* Search */}
      <div className="relative flex-1 max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          className="pl-9 pr-4 py-1.5 rounded-full bg-gray-100 text-sm text-gray-700 w-full outline-none focus:ring-2 focus:ring-primary/20 transition"
        />
      </div>

      {/* Brand center - optional */}
      <div className="absolute left-1/2 -translate-x-1/2 font-bold text-primary-dark text-sm tracking-wide hidden md:block">
        Scholarly
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3 ml-auto">
        <button className="relative w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
          <Bell size={17} className="text-gray-500" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
          <Settings size={17} className="text-gray-500" />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-dark flex items-center justify-center text-white text-xs font-bold cursor-pointer">
          AC
        </div>
      </div>
    </header>
  );
}
