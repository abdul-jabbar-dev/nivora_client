import { NextResponse } from "next/server";
import { ENV } from "@/lib/env";
import { getAuthHeaders, isAdmin } from "@/lib/apiAuth";

export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ message: "Please sign in again." }, { status: 401 });
  const response = await fetch(`${ENV.NEXT_PUBLIC_API_URL}/upload/video`, {
    method: "POST",
    headers: await getAuthHeaders(),
    body: await request.formData(),
  });
  return NextResponse.json(await response.json().catch(() => ({})), { status: response.status });
}
