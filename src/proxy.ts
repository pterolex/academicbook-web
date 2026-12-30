import { type NextRequest, NextResponse } from "next/server";
import { api } from "@/lib/api";

// Old Drupal taxonomy prefixes (decoded Cyrillic) that map to a category.
const TOPIC_PREFIXES = ["/тема/", "/topic/"];

// Topics misspelled on the old site, mapped to the category name.
const TOPIC_ALIASES = new Map([
  ["георгафія", "географія"],
  ["міждисциплінарна літерарура", "міждисциплінарна література"],
]);

// Old info pages with a Cyrillic address, in lower case.
const INFO_PAGES = new Map([
  ["контакти", "/contacts"],
  ["фізико-математична-література", "/physics-math"],
  ["історія-міфологія-релігія", "/history-religion"],
  ["про-магазин-академкнига", "/about"],
  ["о-магазине-академкнига-0", "/about"],
]);

const TRAILING_SLASHES = /\/+$/;
const CYRILLIC = /[Ѐ-ӿ]/;

// Drupal dropped apostrophes from its URLs: "комп'ютерна" became "компютерна".
const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/['’ʼ`]/g, "")
    .replace(/[_-]+/g, " ");

// Returns null only when the API answered and found nothing. Throws when it is
// unavailable, so an outage is never mistaken for a missing page. Next.js does not
// cache requests made in a proxy, so every lookup reaches the API.
async function findSlug(term: string): Promise<string | null> {
  const cats = await api.categories();
  const t = TOPIC_ALIASES.get(norm(term)) ?? norm(term);
  const hit = cats.find(
    (c) => norm(c.nameUa) === t || (c.nameRu && norm(c.nameRu) === t)
  );
  return hit?.slug ?? null;
}

// Redirects a legacy URL to its new page. With no equivalent page the request
// continues to the 404 page; if the lookup fails, crawlers are told to retry.
async function redirectLegacy(
  req: NextRequest,
  findPath: () => Promise<string | null>
): Promise<NextResponse> {
  let pathname: string | null;
  try {
    pathname = await findPath();
  } catch {
    return new NextResponse("Сайт тимчасово недоступний. Спробуйте пізніше.", {
      status: 503,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Retry-After": "600",
      },
    });
  }
  if (!pathname) {
    return NextResponse.next();
  }
  const dest = req.nextUrl.clone();
  dest.search = "";
  dest.pathname = pathname;
  return NextResponse.redirect(dest, 301);
}

export function proxy(req: NextRequest): NextResponse | Promise<NextResponse> {
  // pathname may be percent-encoded for non-ASCII; decode safely.
  let path = req.nextUrl.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {
    /* keep raw */
  }

  const prefix = TOPIC_PREFIXES.find((p) => path.startsWith(p));
  if (prefix) {
    const term = path.slice(prefix.length).replace(TRAILING_SLASHES, "");
    if (!term) {
      return NextResponse.next();
    }
    return redirectLegacy(req, async () => {
      const slug = await findSlug(term);
      return slug && `/c/${slug}`;
    });
  }

  // Legacy Drupal book page: a single Cyrillic slug segment (new routes are all ASCII).
  const seg = path.replace(/^\/+|\/+$/g, "");
  if (seg && !seg.includes("/") && CYRILLIC.test(seg)) {
    return redirectLegacy(req, async () => {
      const infoPage = INFO_PAGES.get(seg.toLowerCase());
      if (infoPage) {
        return infoPage;
      }
      const { code } = await api.resolveLegacyBook(seg);
      return code && `/book/${encodeURIComponent(code)}`;
    });
  }

  return NextResponse.next();
}

export const config = {
  // Run on everything except Next internals/static/api so encoded Cyrillic paths are caught.
  matcher: ["/((?!_next/|api/|favicon.ico).*)"],
};
