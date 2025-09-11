let supabase = null;
try {
  const { createClient } = require("@supabase/supabase-js");
  const rawUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL || "").trim();
  // Auto-correct common mistake where the key name is pasted into the value
  const matchedUrl = rawUrl.match(/https?:\/\/[^\s'\"]+/);
  const supabaseUrl = matchedUrl ? matchedUrl[0] : rawUrl;
  const supabaseAnonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "").trim();
  if (process.env.NODE_ENV !== "production") {
    // eslint-disable-next-line no-console
    console.log("SUPABASE_URL:", supabaseUrl);
    // eslint-disable-next-line no-console
    console.log("ANON_KEY length:", supabaseAnonKey.length);
  }
  if (
    typeof supabaseUrl === "string" && /^https?:\/\//.test(supabaseUrl) &&
    typeof supabaseAnonKey === "string" && supabaseAnonKey.length > 10
  ) {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
  } else {
    // eslint-disable-next-line no-console
    console.warn("Supabase not configured. Check .env.local NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY. URL must start with http(s) and no extra spaces.");
  }
} catch (e) {
  // eslint-disable-next-line no-console
  console.warn("Supabase SDK not available or failed to initialize. Skipping client.");
}

export { supabase };


