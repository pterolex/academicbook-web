import { api } from "@/lib/api";
import { groupCategories } from "@/lib/category";
import { EMAIL_HREF, PHONE_HREF, SHOP } from "@/lib/shop";
import { withUncachedFallback } from "@/lib/uncached-fallback";
import { CategoryList } from "./CategoryList";
import { SidebarBlock } from "./SidebarBlock";

export async function SidebarFirst() {
  const categories = await withUncachedFallback(api.categories(), []);

  return (
    <aside className="column sidebar" id="sidebar-first">
      <div className="section">
        <div className="region region-sidebar-first">
          <SidebarBlock id="block-block-11" title="Контакти">
            <p>
              Телефон:
              <br />
              <a href={PHONE_HREF}>{SHOP.phone}</a>
              <br />
              E-mail:
              <br />
              <a href={EMAIL_HREF}>{SHOP.email}</a>
            </p>
          </SidebarBlock>

          <SidebarBlock
            className="block-menu"
            id="block-menu-menu-subject-menu"
            title="Тематичний каталог"
          >
            <CategoryList groups={groupCategories(categories)} />
          </SidebarBlock>
        </div>
      </div>
    </aside>
  );
}
