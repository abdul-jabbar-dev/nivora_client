// Server only: the headers that our server actions send to the API.
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { ENV } from "@/lib/env";
import { ADMIN_COOKIE, isValidSession } from "@/lib/adminSession";

export async function isAdmin() {
  const cookieStore = await cookies();
  return isValidSession(cookieStore.get(ADMIN_COOKIE)?.value, process.env);
}

export async function getAuthHeaders(): Promise<Record<string, string>> {
  if (await isAdmin()) return { "x-admin-secret": process.env.ADMIN_SECRET! };

  const cookieStore = await cookies();
  const supabase = createServerClient(ENV.SUPABASE_URL, ENV.SUPABASE_ANON_KEY, {
    cookies: { getAll: () => cookieStore.getAll() },
  });
  const { data: { session } } = await supabase.auth.getSession();
  return { Authorization: `Bearer ${session?.access_token || ""}` };
}
