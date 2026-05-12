import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { InstagramIcon } from "../components/instagram-icon";
import { cafeInfo } from "../data/site";

const ctaPosters = [
  {
    src: "/images/cta-visual1.png",
    alt: "Poster Instagram Lumina Cafe pertama",
    className:
      "left-[2%] top-[2%] z-10 w-[48%] -rotate-[8deg] sm:left-[4%] sm:top-[0%] sm:w-[43%] lg:left-[2%] lg:w-[42%]",
  },
  {
    src: "/images/cta-visual2.png",
    alt: "Poster Instagram Lumina Cafe kedua",
    className:
      "right-[0%] top-[17%] z-30 w-[52%] rotate-[5deg] sm:right-[6%] sm:top-[14%] sm:w-[46%] lg:right-[4%] lg:w-[45%]",
  },
  {
    src: "/images/cta-visual3.png",
    alt: "Poster Instagram Lumina Cafe ketiga",
    className:
      "left-[14%] top-[39%] z-20 w-[50%] rotate-[-3deg] sm:left-[21%] sm:top-[42%] sm:w-[44%] lg:left-[22%] lg:w-[43%]",
  },
];

export function InstagramCtaSection() {
  return (
    <section
      className="relative overflow-hidden bg-[#fbfaf6] px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8"
      aria-label="Ikuti Lumina Cafe di Instagram"
    >
      <Image
        src="/images/horizontal-beans-coffee.png"
        alt=""
        width={520}
        height={180}
        className="pointer-events-none absolute -left-20 top-8 hidden w-[300px] -rotate-12 opacity-70 lg:block"
      />

      <div className="mx-auto max-w-[72rem]">
        <div className="grid gap-8 border-y border-stone-200 py-8 md:grid-cols-[minmax(0,0.88fr)_minmax(360px,1.12fr)] md:items-center md:py-10 lg:gap-10">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/75 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-900 shadow-sm">
              <Sparkles className="size-4" aria-hidden="true" />
              Cerita harian
            </p>
            <h2 className="mt-5 max-w-xl text-3xl font-medium leading-[1.08] text-stone-950 sm:text-4xl">
              Follow untuk poster menu, mood harian, dan drop kecil dari bar kami.
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-stone-600">
              Feed kami dibuat seperti papan mood: warna lebih berani, ritme lebih
              santai, tetap dengan kopi yang jadi pusatnya.
            </p>

            <a
              href={cafeInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-7 inline-flex w-full items-center justify-between gap-4 rounded-[18px] border border-stone-200 bg-white px-4 py-3.5 text-stone-950 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-800 hover:text-emerald-900 sm:w-auto sm:min-w-72"
            >
              <span className="inline-flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-[14px] bg-emerald-950 text-white">
                  <InstagramIcon className="size-5" />
                </span>
                <span>
                  <span className="block text-sm text-stone-500">
                    Follow Instagram
                  </span>
                  <span className="block text-base font-medium">
                    {cafeInfo.instagram}
                  </span>
                </span>
              </span>
              <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="relative -mx-4 min-h-[560px] sm:mx-0 sm:min-h-[620px] lg:-mr-10 lg:min-h-[640px]">
            <div className="absolute inset-x-8 top-20 h-72 rounded-full bg-emerald-900/10 blur-3xl" />
            <div className="absolute bottom-10 right-8 h-64 w-64 rounded-full bg-rose-400/10 blur-3xl" />

            {ctaPosters.map((poster) => (
              <Image
                key={poster.src}
                src={poster.src}
                alt={poster.alt}
                width={1086}
                height={1448}
                sizes="(min-width: 1024px) 320px, (min-width: 640px) 42vw, 58vw"
                className={`absolute max-w-none rounded-[22px] object-cover shadow-[0_30px_70px_rgba(15,23,42,0.24)] ring-1 ring-white/70 ${poster.className}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
