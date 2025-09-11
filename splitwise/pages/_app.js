import "@/styles/globals.css";
import Layout from "@/components/Layout";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { useRouter } from "next/router";

export default function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [session, setSession] = useState(null);
  const isAuthPage = router.pathname === "/Signin" || router.pathname === "/Signup";

  useEffect(() => {
    let mounted = true;
    const allowlist = ["/Signin", "/Signup"];
    const init = async () => {
      if (!supabase) {
        setLoading(false);
        return;
      }
      const { data: { session } } = await supabase.auth.getSession();
      if (!mounted) return;
      setSession(session);
      setLoading(false);
      const path = router.pathname;
      if (!session && !allowlist.includes(path)) {
        router.replace("/Signin");
      }
    };
    init();
    const { data: sub } = supabase?.auth.onAuthStateChange((_e, session) => {
      if (!mounted) return;
      setSession(session);
      const path = router.pathname;
      const allowlist = ["/Signin", "/Signup"];
      if (!session && !allowlist.includes(path)) {
        router.replace("/Signin");
      } else if (session && allowlist.includes(path)) {
        router.replace("/");
      }
    }) || { data: { subscription: null } };
    return () => {
      mounted = false;
      sub?.subscription?.unsubscribe?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router.pathname]);

  // Redirect signed-in users away from auth pages
  useEffect(() => {
    if (!supabase) return;
    const allowlist = ["/Signin", "/Signup"];
    if (session && allowlist.includes(router.pathname)) {
      router.replace("/");
    }
  }, [session, router.pathname]);

  return (
    <>
      {isAuthPage ? (
        loading ? (
          <div className="p-4 text-sm text-gray-500 dark:text-gray-400">Loading…</div>
        ) : (
          <Component {...pageProps} />
        )
      ) : (
        <Layout>
          {loading ? (
            <div className="p-4 text-sm text-gray-500 dark:text-gray-400">Loading…</div>
          ) : (
            <Component {...pageProps} />
          )}
        </Layout>
      )}
    </>
  );
}
