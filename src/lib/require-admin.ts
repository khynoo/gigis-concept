import { NextResponse } from "next/server";
import { getPayload } from "@/lib/payload";

/**
 * Returns a 401 response unless the request comes from someone logged in to
 * the admin panel. Admin screens call these API routes from the browser, so
 * the Payload login cookie is sent along automatically.
 *
 * Usage: const denied = await requireAdmin(request); if (denied) return denied;
 */
export async function requireAdmin(request: Request): Promise<NextResponse | null> {
  try {
    const payload = await getPayload();
    const { user } = await payload.auth({ headers: request.headers });
    if (user) return null;
  } catch {
    // fall through to unauthorized
  }
  return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
}
