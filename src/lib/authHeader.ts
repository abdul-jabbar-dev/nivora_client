// Browser side: the login of the visitor, if there is one. Asks Supabase, so it
// is right even before the page has finished loading the session.
import { createClient } from "@/lib/supabase/client";

export async function authHeader(): Promise<Record<string, string>> {
  const { data: { session } } = await createClient().auth.getSession();
  return session ? { Authorization: `Bearer ${session.access_token}` } : {};
}
