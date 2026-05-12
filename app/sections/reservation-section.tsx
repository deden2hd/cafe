import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { cafeInfo } from "../data/site";

export function ReservationSection() {
  return (
    <section id="reservasi" className="px-4 py-20 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-[78rem] overflow-hidden rounded-[2.6rem] border border-white/15 bg-[radial-gradient(circle_at_top_left,_rgba(255,255,255,0.18),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(187,247,208,0.26),_transparent_26%),linear-gradient(135deg,_#064e3b_0%,_#047857_48%,_#86efac_100%)] px-7 py-8 text-white shadow-[0_34px_90px_rgba(6,78,59,0.26)] sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="absolute -top-20 left-12 size-44 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute right-10 top-14 size-56 rounded-full bg-lime-200/18 blur-3xl" />
        <div className="absolute -bottom-16 right-1/3 size-40 rounded-full bg-white/10 blur-3xl" />
        <div className="relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-20">
          <div className="max-w-2xl lg:max-w-[59%]">
            <h2 className="max-w-[17ch] text-3xl font-medium leading-[1.22] tracking-[-0.02em] text-white sm:text-4xl lg:text-[3rem] lg:leading-[1.24]">
              Datang saat harimu terasa{" "}
              <span className="bg-gradient-to-r from-white to-lime-100 bg-clip-text text-transparent">
                lebih tenang
              </span>{" "}
              hari ini
            </h2>
            <p className="mt-5 max-w-xl text-base leading-8 text-white/90 sm:text-lg">
              Reservasi meja terang untuk kerja, sofa untuk ngobrol, atau bar
              seat kalau ingin melihat kopi dibuat dari dekat.
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a
                href={cafeInfo.reservationUrl}
                className="inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-medium text-emerald-950 shadow-[0_20px_40px_rgba(15,23,42,0.18)] transition duration-300 hover:bg-emerald-50"
              >
                <span>Reservasi Sekarang</span>
                <span className="flex size-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-800 shadow-sm">
                  <MessageCircle className="size-4" aria-hidden="true" />
                </span>
              </a>
              <p className="text-sm leading-7 text-white/80">
                Meja nyaman tersedia setiap hari
              </p>
            </div>
          </div>
          <div className="lg:w-[42%]">
            <div className="relative mx-auto h-[20rem] max-w-[28rem] overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 shadow-[0_28px_70px_rgba(6,78,59,0.22)] sm:h-[24rem] lg:h-[26rem] xl:h-[28rem]">
              <Image
                src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1100&q=88"
                alt="Meja kafe dengan kopi dan pastry untuk reservasi"
                fill
                sizes="(min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/30 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

