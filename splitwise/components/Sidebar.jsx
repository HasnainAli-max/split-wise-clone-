import Link from "next/link";
import { useRouter } from "next/router";
import { supabase } from "@/lib/supabaseClient";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: UsersIcon },
  { href: "/friends", label: "Friends", icon: UsersIcon },
  { href: "/groups", label: "Groups", icon: LayersIcon },
  { href: "/activities", label: "Activities", icon: ClockIcon },
  { href: "/account", label: "Account", icon: GearIcon },
];

export default function Sidebar({ onNavigate }) {
  const router = useRouter();
  const current = router.pathname;

  return (
    <div className="h-full flex flex-col">
      {/* Removed extra top spacer/header bar to free space */}

      <nav className="flex-1 overflow-y-auto p-2">
        {nav.map(({ href, label, icon: Icon }) => {
          const active = current === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2 text-sm mb-1
                ${active
                  ? "bg-indigo-50 text-indigo-700 border border-indigo-100 dark:bg-indigo-500/10 dark:text-indigo-300 dark:border-indigo-900/40"
                  : "text-gray-700 hover:bg-gray-50 border border-transparent dark:text-gray-300 dark:hover:bg-gray-800"}`}
            >
              <Icon className={`h-5 w-5 flex-shrink-0 ${active ? "text-indigo-600 dark:text-indigo-400" : "text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300"}`} />
              <span className="hidden lg:group-hover/aside:block truncate">{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-3 border-t border-gray-200 dark:border-gray-800">
        <button
          onClick={async () => { if (!supabase) return; await supabase.auth.signOut(); router.push('/Signin'); }}
          className="w-full group flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-left border border-transparent hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
        >
          <LogoutIcon className="h-5 w-5 flex-shrink-0 text-gray-400 group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300" />
          <span className="hidden lg:group-hover/aside:block truncate">Sign out</span>
        </button>
      </div>
    </div>
  );
}

/* --- Minimal inline icons (no extra deps) --- */
function UsersIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}
function LayersIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="m12 2 9 5-9 5-9-5 9-5z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 17 9 5 9-5" />
    </svg>
  );
}
function ClockIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}
function GearIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V22a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H2a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 7 4.69 1.65 1.65 0 0 0 8.51 4H9a2 2 0 1 1 4 0h.49A1.65 1.65 0 0 0 15 4.69c.15.36.41.67.74.9l.06.06a2 2 0 1 1 2.83 2.83l-.06.06c-.33.23-.59.54-.74.9.13.31.2.65.2 1s-.07.69-.2 1z" />
    </svg>
  );
}

function LogoutIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}
