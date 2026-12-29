import { type NextRequest, NextResponse } from "next/server";
import { internalHeaders } from "@/lib/internal-headers";

const API =
  process.env.API_URL_SERVER ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:3001";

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

interface Category {
  nameRu: string | null;
  nameUa: string;
  slug: string;
}

// Drupal dropped apostrophes from its URLs: "комп'ютерна" became "компютерна".
const norm = (s: string) =>
  s
    .trim()
    .toLowerCase()
    .replace(/['’ʼ`]/g, "")
    .replace(/[_-]+/g, " ");

// Both lookups return null only when the API answered and found nothing. They
// throw when it is unavailable, so an outage is never mistaken for a missing page.
async function findSlug(term: string): Promise<string | null> {
  const res = await fetch(`${API}/categories`, {
    headers: internalHeaders(),
    next: { revalidate: 3600 },
  });
  if (!res.ok) {
    throw new Error(`API ${res.status}`);
  }
  const cats: Category[] = await res.json();
  const t = TOPIC_ALIASES.get(norm(term)) ?? norm(term);
  const hit = cats.find(
    (c) => norm(c.nameUa) === t || (c.nameRu && norm(c.nameRu) === t)
  );
  return hit?.slug ?? null;
}

async function resolveBook(slug: string): Promise<string | null> {
  const res = await fetch(
    `${API}/books/resolve-legacy?slug=${encodeURIComponent(slug)}`,
    { headers: internalHeaders(), next: { revalidate: 3600 } }
  );
  if (!res.ok) {
    throw new Error(`API ${res.status}`);
  }
  const data: { code: string | null } = await res.json();
  return data.code;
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

export function middleware(
  req: NextRequest
): NextResponse | Promise<NextResponse> {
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
      const code = await resolveBook(seg);
      return code && `/book/${encodeURIComponent(code)}`;
    });
  }

  return NextResponse.next();
}

export const config = {
  // Run on everything except Next internals/static/api so encoded Cyrillic paths are caught.
  matcher: ["/((?!_next/|api/|favicon.ico).*)"],
};
