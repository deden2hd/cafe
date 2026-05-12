import Image from "next/image";
import { CompassSparkle } from "../components/compass-sparkle";
import { MenuSectionContent } from "../menu-section";

export function MenuSection() {
  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#fbfaf6] px-4 pb-48 pt-28 text-stone-950 sm:px-6 sm:pb-56 sm:pt-32 lg:px-8 lg:pb-64 lg:pt-40"
    >
      <Image
        src="/images/beans-coffee.png"
        alt=""
        width={400}
        height={400}
        className="pointer-events-none absolute -right-16 -top-10 z-0 w-[200px] object-contain sm:w-[260px] lg:w-[320px]"
      />
      <Image
        src="/images/latte-liquid.png"
        alt=""
        width={600}
        height={300}
        className="pointer-events-none absolute -bottom-8 left-1/2 z-0 w-[320px] -translate-x-1/2 object-contain sm:w-[440px] lg:w-[560px]"
      />
      <CompassSparkle className="absolute right-[8%] top-16 hidden size-6 text-emerald-900/15 lg:block" />
      <CompassSparkle className="absolute left-[6%] bottom-20 hidden size-4 text-emerald-900/12 lg:block" />
      <MenuSectionContent />
    </section>
  );
}

