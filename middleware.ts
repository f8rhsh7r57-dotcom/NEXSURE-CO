import { NextResponse }      from "next/server";
import type { NextRequest }  from "next/server";
import { authMiddleware }    from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  // ── Rate limiting headers ──────────────────────────────────────────────────
  const response = await authMiddleware(request);

  // ── Security headers ───────────────────────────────────────────────────────
  if (response) {
    response.headers.set("X-Request-Id", crypto.randomUUID());
    response.headers.set("X-Powered-By", "Nexsure Co");
  }

  return response || NextResponse.next();
}

// ── Matcher: run middleware on all routes except static assets ────────────────
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
