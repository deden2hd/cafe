import Image from "next/image";

export function ValueBentoSection() {
  return (
    <section id="layanan" className="bg-[#f5f5f2] px-4 py-24 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,48%)_minmax(0,52%)] lg:items-start">
            <div>
              <p className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-900/10 bg-white/75 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-900 shadow-sm">
                <span className="size-1.5 rounded-full bg-emerald-700 shadow-[0_0_0_3px_rgba(4,120,87,0.1)]" />
                Mengapa Memilih Kami
              </p>
              <h2 className="mt-5 max-w-xl text-3xl font-medium leading-[1.1] tracking-normal text-stone-950 sm:text-4xl lg:text-5xl">
                Lebih dari sekadar tempat ngopi
              </h2>
            </div>
            <div className="max-w-2xl lg:ml-auto">
              <p className="text-base leading-8 text-stone-600 sm:text-lg">
                Kami merancang setiap detail dari rasa, ruang, hingga cara
                melayani agar setiap kunjungan terasa konsisten, nyaman, dan
                layak untuk diulang.
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)_minmax(0,0.82fr)] lg:grid-rows-[minmax(228px,auto)_minmax(206px,auto)]">
            <article className="group relative min-h-[520px] overflow-hidden rounded-[24px] border border-stone-950/10 bg-stone-950 shadow-[0_28px_58px_rgba(17,17,19,0.16)] lg:col-start-1 lg:row-span-2">
              <Image
                src="/images/hero-bento.png"
                alt="Secangkir kopi hangat di meja kayu dengan suasana tenang"
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="scale-110 object-cover object-[center_44%] brightness-90 contrast-105 transition duration-700 group-hover:scale-[1.14]"
              />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_76%_16%,rgba(255,255,255,0.22),transparent_32%),linear-gradient(to_top,rgba(0,0,0,0.66),rgba(0,0,0,0.18)_40%,transparent_72%)]" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="max-w-[11ch] text-4xl font-medium leading-[0.96] tracking-[-0.035em] text-[#f6faf3]">
                  Ritme yang Tidak Terburu
                </h3>
                <p className="mt-4 max-w-[20ch] text-base leading-7 text-[#f6faf3]/88">
                  Tempat untuk berhenti sejenak tanpa distraksi, tanpa tekanan.
                </p>
              </div>
            </article>

            <article className="grid min-h-[228px] overflow-hidden rounded-[24px] border border-stone-950/10 bg-white p-5 shadow-[0_22px_46px_rgba(17,17,19,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_rgba(17,17,19,0.08)] sm:grid-cols-[0.95fr_1.05fr] sm:items-center lg:col-span-2 lg:col-start-2 lg:row-start-1">
              <div className="relative z-10 grid content-center gap-3 sm:max-w-[22ch]">
                <h3 className="max-w-none text-3xl font-medium leading-[1.02] tracking-[-0.035em] text-stone-950">
                  Rasa yang Selalu Konsisten
                </h3>
                <p className="max-w-[30ch] text-sm leading-7 text-stone-600">
                  Diracik dengan standar yang sama setiap hari, tanpa kompromi.
                </p>
              </div>
              <div className="relative mt-5 flex h-full min-h-[150px] items-center justify-end overflow-hidden sm:mt-0">
                <Image
                  src="/images/horizontal-beans-coffee.png"
                  alt="House Latte sebagai menu signature"
                  width={420}
                  height={240}
                  sizes="(min-width: 1024px) 26vw, 100vw"
                  className="w-full max-w-[316px] object-contain"
                />
              </div>
            </article>

            <article className="grid min-h-[206px] overflow-hidden rounded-[24px] border border-emerald-900/30 bg-gradient-to-b from-[#3d8f70] via-[#2a6f55] to-[#1d5841] px-6 pb-0 pt-6 shadow-[0_22px_44px_rgba(20,49,37,0.2)] lg:col-start-2 lg:row-start-2">
              <div className="relative z-10 grid gap-3">
                <h3 className="max-w-[10ch] text-3xl font-medium leading-[1.02] tracking-[-0.035em] text-[#f7fbf8]">
                  Dilayani dengan Perhatian
                </h3>
                <p className="max-w-[26ch] text-base leading-7 text-[#f0f8f3]/88">
                  Bukan sekadar menyajikan, tapi memahami ritmemu.
                </p>
              </div>
              <div className="relative mt-4 flex min-h-[148px] items-end justify-center overflow-hidden rounded-[20px]">
                <Image
                  src="/images/here-is-your-coffee.png"
                  alt="Barista Lumina Cafe melayani customer"
                  width={420}
                  height={260}
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="mb-[-1%] ml-[-7%] w-[124%] max-w-none object-contain drop-shadow-[0_16px_24px_rgba(9,28,20,0.25)]"
                />
              </div>
            </article>

            <article className="grid min-h-[206px] overflow-hidden rounded-[24px] border border-stone-950/10 bg-white px-6 pb-0 pt-6 shadow-[0_22px_46px_rgba(17,17,19,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_28px_56px_rgba(17,17,19,0.08)] lg:col-start-3 lg:row-start-2">
              <div className="relative z-10 grid gap-3">
                <h3 className="max-w-[10ch] text-3xl font-medium leading-[1.02] tracking-[-0.035em] text-stone-950">
                  Diseduh Saat Kamu Butuh
                </h3>
                <p className="max-w-[26ch] text-base leading-7 text-stone-600">
                  Selalu fresh, diracik cepat, dan siap menemani ritmemu tanpa
                  menunggu lama.
                </p>
              </div>
              <div className="relative mt-4 flex min-h-[148px] items-end justify-center overflow-hidden rounded-[20px]">
                <Image
                  src="/images/a-glass-of-coffee.png"
                  alt="Cold Brew yang baru diseduh"
                  width={320}
                  height={220}
                  sizes="(min-width: 1024px) 20vw, 100vw"
                  className="mb-[-2px] w-[110%] max-w-[268px] object-contain"
                />
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

