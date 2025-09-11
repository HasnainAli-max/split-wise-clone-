import { useState } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* Top Navbar */}
      <Navbar onToggleSidebar={() => setMobileSidebarOpen((v) => !v)} />

      <div className="flex">
        {/* Mobile overlay */}
        <div
          className={`fixed inset-0 z-30 bg-black/40 transition-opacity duration-200 lg:hidden ${mobileSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={() => setMobileSidebarOpen(false)}
        />

        {/* Sidebar: mobile slides in; desktop collapsed by default, expands on hover */}
        <aside className={`peer group/aside fixed z-40 top-14 left-0 h-[calc(100vh-3.5rem)] overflow-hidden bg-white border-r border-gray-200 transition-[width,transform] duration-200 ease-in-out will-change-[width,transform] dark:bg-gray-900 dark:border-gray-800
          w-64 sm:w-72 md:w-80 -translate-x-full ${mobileSidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0 lg:w-16 lg:hover:w-72`}>
          <Sidebar />
        </aside>

        {/* Main content */}
        <main className="flex-1 w-full pt-14 lg:ml-16 peer-hover:lg:ml-72 transition-[margin] duration-200">
          <div className="p-4 md:p-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
