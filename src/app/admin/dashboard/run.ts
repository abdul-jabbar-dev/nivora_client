"use server";

import { revalidatePath } from "next/cache";
import { unstable_rethrow } from "next/navigation";
import * as shop from "./actions";
import * as requests from "./requests/actions";
import * as orders from "@/services/adminOrderService";

const ALL: Record<string, (...args: any[]) => Promise<any>> = { ...shop, ...requests, ...orders };

// A live site hides the message of a thrown error, so it is returned instead.
export async function runAdmin(name: string, args: any[]): Promise<{ data?: any; error?: string }> {
  if (!Object.hasOwn(ALL, name)) return { error: "Unknown action" };
  try {
    const data = await ALL[name](...args);
    // A change is seen in the shop at once, not after the cache runs out.
    if (!name.startsWith("get")) revalidatePath("/", "layout");
    return { data };
  } catch (error) {
    unstable_rethrow(error);
    return { error: (error as Error).message };
  }
}
