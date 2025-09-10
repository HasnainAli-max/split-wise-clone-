let supabase = null;
try {
  const { createClient } = require("@supabase/supabase-js");
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (typeof supabaseUrl === "string" && /^https?:\/\//.test(supabaseUrl) && typeof supabaseAnonKey === "string" && supabaseAnonKey.length > 20) {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } else {
    // eslint-disable-next-line no-console
    console.warn("Supabase not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local");
  }
} catch (e) {
  // eslint-disable-next-line no-console
  console.warn("Supabase SDK not available or failed to initialize. Skipping client.");
}

export { supabase };


