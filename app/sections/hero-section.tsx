import Image from "next/image";
import { ArrowRight, Coffee, MapPin, Sparkles, Star } from "lucide-react";
import { CompassSparkle } from "../components/compass-sparkle";

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative px-4 pb-20 pt-28 sm:px-6 md:pt-32 lg:px-8 lg:pb-24 lg:pt-36"
    >
      <div className="mx-auto grid max-w-[78rem] items-center gap-10 lg:grid-cols-[minmax(0,1.82fr)_minmax(280px,360px)] lg:gap-8 xl:grid-cols-[minmax(0,1.95fr)_minmax(300px,380px)] xl:gap-10">
        <div className="relative z-10 flex flex-col items-center text-center lg:items-start lg:text-left">
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-stone-800 shadow-sm ring-1 ring-stone-200">
            <Sparkles
              className="size-4 fill-emerald-600 text-emerald-600"
              aria-hidden="true"
            />
            Kafe tenang di tengah kota
          </p>
          <h1 className="mt-6 max-w-2xl text-4xl font-medium leading-[1.08] text-stone-950 sm:text-6xl lg:max-w-full lg:text-[3.55rem] xl:text-6xl">
            Tempat Tenang Untuk Secangkir Kopi Hari Ini
          </h1>
          <p className="mt-6 max-w-2xl text-base font-normal leading-6 text-stone-700 sm:text-md lg:max-w-[40rem]">
            Aroma single-origin menyapa sejak pintu terbuka, cahaya alami
            menembus jendela besar, dan playlist lembut menemani setiap
            tegukan. <br />
            Menu ditulis jelas, harga transparan, ruang dirancang agar kamu bisa
            fokus kerja atau sekadar menikmati hari tanpa terburu-buru.
          </p>
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
            <a
              href="#menu"
              className="inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-900 px-7 py-3.5 text-base font-medium text-white transition hover:bg-emerald-800"
            >
              Lihat menu
              <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href="#suasana"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-7 py-3.5 text-base font-medium text-stone-900 transition hover:border-emerald-700 hover:text-emerald-800"
            >
              Lihat tempat
              <MapPin className="size-4" aria-hidden="true" />
            </a>
          </div>
          <div className="mt-7 flex flex-row flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-stone-500 lg:justify-start">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white shadow-sm ring-1 ring-stone-200">
              <Star
                className="size-4 fill-emerald-700 text-emerald-700"
                aria-hidden="true"
              />
            </span>
            <span className="font-medium text-stone-900">4.8 rating tamu</span>
            <span className="text-stone-300">{"\u2022"}</span>
            <span>Menu jelas sebelum datang</span>
            <span className="text-stone-300">{"\u2022"}</span>
            <span>08.00 - 22.00</span>
          </div>
        </div>

        <div id="suasana" className="order-last lg:order-none">
          <div className="relative mx-auto w-full max-w-[25rem] lg:ml-auto lg:max-w-[24rem] xl:max-w-[26rem]">
            <CompassSparkle className="absolute -left-8 top-8 hidden size-7 text-emerald-800/35 sm:block" />
            <CompassSparkle className="absolute -right-5 top-28 hidden size-5 text-lime-600/40 sm:block" />
            <CompassSparkle className="absolute -left-5 bottom-24 hidden size-4 text-emerald-700/30 sm:block" />
            <CompassSparkle className="absolute right-10 -top-6 hidden size-3 text-stone-400/40 sm:block" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-white bg-stone-100 shadow-[0_28px_80px_rgba(15,23,42,0.12)]">
              <Image
                src="/images/hero-image.png"
                alt="Barista perempuan Asia menyajikan kopi kepada customer di kafe"
                fill
                priority
                sizes="(min-width: 1024px) 390px, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/38 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 rounded-[18px] border border-white/80 bg-white p-4 shadow-[0_18px_45px_rgba(15,23,42,0.14)]">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[14px] bg-emerald-50 text-emerald-800">
                    <Coffee className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-stone-950">
                      Servis hangat, menu jelas
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-stone-500">
                      Dibantu pilih kopi tanpa terasa canggung.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="absolute -bottom-5 left-10 right-10 -z-10 h-10 rounded-full bg-emerald-900/12 blur-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

