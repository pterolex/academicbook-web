import { Suspense } from "react";
import { AdminOverlay } from "@/components/AdminOverlay";
import { AdminToolbar } from "@/components/AdminToolbar";
import { Breadcrumb } from "@/components/Breadcrumb";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileHeader } from "@/components/MobileHeader";
import { RecaptchaProvider } from "@/components/RecaptchaProvider";
import { SearchBox } from "@/components/SearchBox";
import { SidebarFirst } from "@/components/SidebarFirst";
import { SidebarSecond } from "@/components/SidebarSecond";
import { TopNav } from "@/components/TopNav";

// Public storefront is cacheable; revalidate hourly (ISR).
// Cart/checkout/account pages opt back into force-dynamic individually.
export const revalidate = 3600;

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RecaptchaProvider>
      <div className="two-sidebars ab-root">
        <AdminToolbar />
        <AdminOverlay />
        <MobileHeader />
        <div id="page-wrapper">
          <div id="page">
            <Header />
            <TopNav />
            <div id="main-wrapper">
              <div className="ab-main" id="main">
                <SidebarFirst />
                <section className="column" id="content">
                  <div className="ab-section ab-searchbar">
                    <Suspense fallback={null}>
                      <SearchBox />
                    </Suspense>
                    <Breadcrumb />
                  </div>
                  <div className="section">{children}</div>
                </section>
                <SidebarSecond />
              </div>
            </div>
            <Footer />
          </div>
        </div>
      </div>
    </RecaptchaProvider>
  );
}
