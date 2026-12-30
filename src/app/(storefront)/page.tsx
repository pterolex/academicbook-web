import Link from "next/link";
import { BookGrid } from "@/components/BookGrid";
import { api } from "@/lib/api";
import { SITE_URL } from "@/lib/env";
import { toJsonLd } from "@/lib/json-ld";
import { publicPageMetadata, SITE_NAME } from "@/lib/seo";
import { EMAIL_HREF, PHONE_HREF, SHOP } from "@/lib/shop";
import { withUncachedFallback } from "@/lib/uncached-fallback";

export const metadata = publicPageMetadata({ path: "/" });

// Tells Google which site name to show in results. It is read only on the home page.
const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Академкнига",
  alternateName: SITE_NAME,
  url: `${SITE_URL}/`,
};

export default async function HomePage() {
  const latest = await withUncachedFallback(
    api.books({ sort: "newest", pageSize: "12" }),
    null
  );
  const books = latest?.items ?? [];

  return (
    <div className="space-y-6">
      <script
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD, escaped by toJsonLd
        dangerouslySetInnerHTML={{ __html: toJsonLd(websiteJsonLd) }}
        type="application/ld+json"
      />
      <section
        className="rounded-sm border p-4"
        style={{
          background: "var(--ab-paper)",
          borderColor: "var(--ab-border)",
        }}
      >
        <h1 className="mb-2 text-2xl">
          Книжковий магазин «Академкнига» № 7 в Києві — одна з найстаріших
          книгарень
        </h1>
        <p>
          У магазині <strong>Академкнига</strong> одночасно представлено до 8000
          різних видань. Великий вибір книг з філософії, історії, психології,
          підручники для ВНЗ, словники, найбільший в місті асортимент
          фізико-математичної літератури, а також книги з мистецтва, дитячу та
          художню літературу, книги про Київ.
        </p>
        <p className="mt-2">
          Є великий букіністичний відділ: в основному точні науки, математика
          (книги на комісію не приймаються). Працює система попереднього
          замовлення. Пересилання книг по Україні та в країни СНД — Укрпошта,
          Нова пошта.
        </p>
        <p className="mt-2 text-[color:var(--ab-muted)] text-sm">
          Зв’язок: <a href={PHONE_HREF}>{SHOP.phone}</a>,{" "}
          <a href={EMAIL_HREF}>{SHOP.email}</a>.
        </p>
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <h2 className="text-lg">Нові надходження</h2>
          <Link className="text-sm" href="/search">
            Усі книги →
          </Link>
        </div>
        {books.length === 0 ? (
          <p className="text-[color:var(--ab-muted)] text-sm">
            Каталог зараз недоступний. Будь ласка, зазирніть пізніше.
          </p>
        ) : (
          <BookGrid books={books} />
        )}
      </section>
    </div>
  );
}
