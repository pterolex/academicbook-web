import Link from "next/link";
import { api } from "@/lib/api";
import { withUncachedFallback } from "@/lib/uncached-fallback";

export async function SidebarFirst() {
  const categories = await withUncachedFallback(api.categories(), []);

  return (
    <aside className="column sidebar" id="sidebar-first">
      <div className="section">
        <div className="region region-sidebar-first">
          <div className="block-block clearfix block" id="block-block-11">
            <h2>Контакти</h2>
            <div className="content">
              <p>
                Телефон: <strong>+38(099) 3862655</strong>
                <br />
                E-mail:
                <br />
                <a href="mailto:akadem7@iptelecom.net.ua">
                  akadem7@iptelecom.net.ua
                </a>
                <br />
                <strong>
                  <Link href="/checkout">Форма замовлення</Link>
                </strong>
              </p>
            </div>
          </div>

          <div
            className="block-menu clearfix block"
            id="block-menu-menu-subject-menu"
          >
            <h2>Тематичний каталог</h2>
            <div className="content">
              <ul className="menu">
                {categories.length === 0 && (
                  <li className="ab-muted">Каталог порожній</li>
                )}
                {categories.map((c) => (
                  <li className="leaf" key={c.id}>
                    <Link href={`/c/${c.slug}`} title={c.nameUa}>
                      {c.nameUa}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
