import { BusinessesSection } from "./businesses-section";
import { HeroSlider } from "./hero-slider";
import { SiteHeader } from "./site-header";

export function StorefrontHome() {
  return (
    <>
      <SiteHeader />
      <main className="bg-[#f7f9f5] pt-20 text-[#17372d]">
        <HeroSlider />
        <BusinessesSection />
      </main>
    </>
  );
}
