import { createServerClient as createSupabaseServerClient } from "@supabase/ssr";

export function createServerClient(cookies?: { [key: string]: string }) {
  return createSupabaseServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookies
            ? Object.entries(cookies).map(([name, value]) => ({ name, value }))
            : [];
        },
        setAll() {
          // Não necessário para API routes ou getServerSideProps
        },
        remove() {
          // Não necessário para API routes ou getServerSideProps
        },
        get(name: string) {
          return cookies ? cookies[name] : undefined;
        },
      },
    }
  );
}