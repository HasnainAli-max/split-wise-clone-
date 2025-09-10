import { supabase } from '@/lib/supabaseClient'

export default function Account() {
  const signOut = async () => {
    if (!supabase) return
    await supabase.auth.signOut()
  }
  return (
    <div className="space-y-2">
      <h1 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Account</h1>
      <button onClick={signOut} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-800">Sign out</button>
    </div>
  );
}


