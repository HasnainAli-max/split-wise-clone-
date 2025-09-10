import { useEffect, useState } from "react";

export default function Navbar({ onToggleSidebar }) {
  const [theme, setTheme] = useState("system");
  const isDark = theme === "dark";

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    if (stored === "light" || stored === "dark") {
      setTheme(stored);
      return;
    }
    // Fallback to system preference
    const prefersDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setTheme(prefersDark ? "dark" : "light");
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    const root = document.documentElement;
    const body = document.body;
    const apply = theme === "dark";
    root.classList.toggle("dark", apply);
    body.classList.toggle("dark", apply);
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-14 bg-white border-b border-gray-200 dark:bg-gray-900 dark:border-gray-800">
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {/* Mobile menu button */}
          {/* Mobile menu button */}
          <button
            onClick={onToggleSidebar}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-gray-200 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800"
            aria-label="Toggle sidebar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700 dark:text-gray-200"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 6h18M3 12h18M3 18h18" />
            </svg>
          </button>

          <span className="font-semibold tracking-tight text-gray-900 dark:text-gray-100">Your App</span>
        </div>

        {/* Simple search box (optional) */}
        <div className="hidden md:flex items-center flex-1 max-w-xl mx-4">
          <div className="relative w-full">
            <input
              className="w-full rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 pl-9 text-sm outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100 dark:placeholder:text-gray-400 dark:focus:bg-gray-800"
              placeholder="Search…"
            />
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
          </div>
        </div>

        {/* Right side actions */}
        <div className="flex items-center gap-2">
          <button className="hidden sm:inline-flex items-center px-3 py-2 text-sm rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-700 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800">
            New
          </button>

          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-gray-200 hover:bg-gray-50 text-gray-700 dark:text-gray-200 dark:border-gray-700 dark:hover:bg-gray-800"
            title={isDark ? "Switch to light" : "Switch to dark"}
          >
            {isDark ? (
              // Sun icon (for dark mode → show sun to switch to light)
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5.64 5.64 4.22 4.22M19.78 19.78l-1.42-1.42M5.64 18.36 4.22 19.78M19.78 4.22l-1.42 1.42" />
              </svg>
            ) : (
              // Moon icon (for light mode → show moon to switch to dark)
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z" />
              </svg>
            )}
          </button>

          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500" />
        </div>
      </div>
    </header>
  );
}
