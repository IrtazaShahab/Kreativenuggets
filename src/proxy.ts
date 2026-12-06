import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/data/services";
import { industries } from "@/data/industries";

/**
 * Returns a real HTTP 404 for unknown service/industry slugs.
 *
 * With Cache Components the prerendered shell starts the response with a 200,
 * so a notFound() inside the page can only produce a soft 404 (noindex). The
 * check has to run here, before streaming. It is a cheap in-memory lookup.
 */
const validSlugs: Record<string, Set<string>> = {
  services: new Set(services.map((s) => s.slug)),
  industries: new Set(industries.map((i) => i.slug)),
};

export function proxy(request: NextRequest) {
  const [, section, slug, ...rest] = request.nextUrl.pathname.split("/");
  const known = validSlugs[section];
  if (known && slug && (rest.length > 0 || !known.has(slug))) {
    // Rewriting to an unmatched path renders app/not-found.tsx with status 404.
    return NextResponse.rewrite(new URL("/__not-found", request.url), { status: 404 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/services/:path+", "/industries/:path+"],
};
