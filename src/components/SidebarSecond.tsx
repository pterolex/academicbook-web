import { SidebarAuth } from "./SidebarAuth";
import { SidebarBlock } from "./SidebarBlock";
import { SidebarCart } from "./SidebarCart";

export function SidebarSecond() {
  return (
    <aside className="column sidebar" id="sidebar-second">
      <div className="section">
        <div className="region region-sidebar-second">
          <SidebarCart />
          <SidebarAuth />

          <SidebarBlock id="block-block-13">
            <p>
              <span className="promo-title">МАТЕМАТИКА</span>
            </p>
            <p className="promo-sub">
              підготовка до тестування;
              <br />
              математика для студентів всіх
              <br />
              спеціальностей, в т. ч. мехмату
            </p>
            <p style={{ fontWeight: 700 }}>
              067-1363735
              <br />
              <a href="mailto:acbookkiev@gmail.com">acbookkiev@gmail.com</a>
            </p>
          </SidebarBlock>
        </div>
      </div>
    </aside>
  );
}
