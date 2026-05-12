import Image from "next/image";
import { Wifi } from "lucide-react";
import { featuredFacilities } from "../data/site";

export function FacilitiesSection() {
  return (
    <section id="fasilitas" className="bg-[#fbfaf6] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,48%)_minmax(0,52%)] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/75 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-900 shadow-sm">
              <Wifi className="size-4" aria-hidden="true" />
              Fasilitas
            </p>
            <h2 className="mt-5 max-w-xl text-3xl font-medium leading-[1.1] tracking-normal text-stone-950 sm:text-4xl lg:text-5xl">
              Ruang Nyaman Untuk Semua Ritme
            </h2>
          </div>

          <div className="max-w-2xl lg:ml-auto">
            <p className="text-base leading-8 text-stone-600 sm:text-lg">
              Tempatnya dibuat jelas terlihat, supaya tamu bisa membayangkan
              duduk di sana sebelum datang. Dari meja kerja, bar seat, sampai
              sudut ngobrol, semuanya dibuat mudah dipilih.
            </p>
          </div>
        </div>

        <div className="relative mt-14">
          <div className="relative aspect-[16/9] overflow-hidden rounded-[30px] bg-stone-100 shadow-[0_28px_90px_rgba(15,23,42,0.12)]">
            <Image
              src="/images/suasana-cafe.png"
              alt="Suasana Lumina Cafe yang nyaman dan tenang"
              fill
              sizes="(min-width: 1280px) 1280px, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {featuredFacilities.map((item) => (
            <article key={item.title} className="rounded-[24px] bg-white p-6 text-center">
              <item.icon
                className="mx-auto size-5 text-emerald-800"
                aria-hidden="true"
              />
              <h3 className="mt-5 text-lg font-medium text-stone-950">
                {item.title}
              </h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-stone-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

