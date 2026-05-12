import { Navbar } from "./navbar";
import { ScrollStatement } from "./scroll-statement";
import { FacilitiesSection } from "./sections/facilities-section";
import { HeroSection } from "./sections/hero-section";
import { InstagramCtaSection } from "./sections/instagram-cta-section";
import { MenuSection } from "./sections/menu-section-wrapper";
import { SiteFooter } from "./sections/site-footer";
import { TrustSection } from "./sections/trust-section";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfaf6] pb-24 text-stone-900 md:pb-0">
      <Navbar />

      <HeroSection />
      <TrustSection />

      <MenuSection />
      <FacilitiesSection />
      <ScrollStatement />
      <InstagramCtaSection />
      <SiteFooter />
    </main>
  );
}
