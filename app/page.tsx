import Image from "next/image";
import {
  ArrowRight,
  Bike,
  CalendarCheck,
  Check,
  Clock3,
  Coffee,
  CupSoda,
  Leaf,
  MapPin,
  MessageCircle,
  Music2,
  PlugZap,
  Sparkles,
  Star,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

const products = [
  {
    name: "Pandan Cream Latte",
    price: "38K",
    note: "espresso, susu segar, pandan cream",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Kopi Susu Aren",
    price: "32K",
    note: "house blend, aren cair, aftertaste cokelat",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
  },
  {
    name: "Matcha Cloud",
    price: "42K",
    note: "matcha ceremonial, vanilla foam, oat milk",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=85",
  },
];

const facilities: Array<{
  icon: LucideIcon;
  title: string;
  text: string;
}> = [
  {
    icon: Wifi,
    title: "Wi-Fi stabil",
    text: "Cukup cepat untuk kerja ringan, kelas online, dan unggah konten.",
  },
  {
    icon: PlugZap,
    title: "Colokan dekat meja",
    text: "Meja kerja dibuat praktis, bukan sekadar cantik untuk foto.",
  },
  {
    icon: Music2,
    title: "Musik tidak berisik",
    text: "Playlist lembut agar obrolan tetap enak dan kepala tetap ringan.",
  },
  {
    icon: Bike,
    title: "Parkir mudah",
    text: "Area singgah singkat tersedia untuk motor, sepeda, dan ride-hailing.",
  },
];

const reasons = [
  "Menu ditulis jelas dengan rasa utama dan kisaran harga.",
  "Barista membantu memilih kopi tanpa membuat tamu canggung.",
  "Tempat terang, bersih, dan mudah dipakai untuk foto natural.",
  "Pesanan meja kecil tetap dilayani seramah rombongan besar.",
];

const faqs = [
  {
    question: "Apakah cocok untuk kerja laptop?",
    answer:
      "Cocok. Area dekat jendela punya meja lebih lebar, colokan, dan cahaya yang nyaman.",
  },
  {
    question: "Ada menu non-kopi?",
    answer:
      "Ada matcha, cokelat, teh buah, mocktail ringan, dan beberapa pastry harian.",
  },
  {
    question: "Bisa reservasi meja?",
    answer:
      "Bisa untuk 4 orang atau lebih lewat WhatsApp, terutama sore dan akhir pekan.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-700">
        {eyebrow}
      </p>
      <h2 className="mt-4 text-3xl font-medium leading-[1.22] text-stone-950 sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-8 text-stone-600 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#fbfaf6] text-stone-900">
      <nav className="fixed inset-x-0 top-0 z-40 border-b border-stone-200/70 bg-[#fbfaf6]/86 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <a href="#home" className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-emerald-900 text-white">
              <Leaf className="size-4" aria-hidden="true" />
            </span>
            <span className="text-base font-medium">Lumina Cafe</span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-stone-600 md:flex">
            <a href="#menu" className="transition hover:text-emerald-800">
              Menu
            </a>
            <a href="#fasilitas" className="transition hover:text-emerald-800">
              Fasilitas
            </a>
            <a href="#faq" className="transition hover:text-emerald-800">
              FAQ
            </a>
          </div>
          <a
            href="#reservasi"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-emerald-900 px-4 text-sm font-medium text-white transition hover:bg-emerald-800"
          >
            Reservasi
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </nav>

      <section
        id="home"
        className="relative min-h-[92vh] px-5 pb-16 pt-28 sm:px-8 lg:pt-32"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[0.94fr_1.06fr]">
          <div className="relative z-10">
            <p className="inline-flex items-center gap-2 rounded-full border border-emerald-900/15 bg-white/70 px-4 py-2 text-sm font-medium text-emerald-800 shadow-sm">
              <Sparkles className="size-4" aria-hidden="true" />
              Kopi tenang di tengah kota
            </p>
            <h1 className="mt-7 max-w-2xl text-5xl font-medium leading-[1.13] text-stone-950 sm:text-7xl">
              Tempat Tenang Untuk Kopi Hari Ini
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-9 text-stone-600">
              Menu jelas, ruang terang, dan servis yang membuat tamu merasa
              disambut sejak pintu dibuka.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#menu"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-emerald-900 px-6 text-sm font-medium text-white transition hover:bg-emerald-800"
              >
                Lihat menu
                <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a
                href="#suasana"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-stone-300 bg-white px-6 text-sm font-medium text-stone-900 transition hover:border-emerald-700 hover:text-emerald-800"
              >
                Lihat tempat
                <MapPin className="size-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div id="suasana" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-stone-200 shadow-2xl shadow-emerald-950/10 sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=88"
                alt="Interior kafe terang dengan meja kayu dan tanaman"
                fill
                priority
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-7 left-5 right-5 grid gap-3 rounded-3xl border border-white/70 bg-white/90 p-4 shadow-xl shadow-stone-900/10 backdrop-blur sm:left-auto sm:right-8 sm:w-80">
              <div className="flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-emerald-50 text-emerald-800">
                  <Clock3 className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-sm font-medium text-stone-950">
                    Buka 08.00 - 22.00
                  </p>
                  <p className="text-sm text-stone-500">
                    Tenang untuk pagi, hidup untuk sore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className="px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Menu"
            title="Menu Jelas, Rasa Tetap Hangat"
            description="Produk jadi pusat perhatian: foto nyata, bahan utama, dan harga terlihat sejak awal."
          />

          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.name}
                className="overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10"
              >
                <div className="relative aspect-[4/3] bg-stone-100">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 32vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-2xl font-medium leading-snug text-stone-950">
                      {product.name}
                    </h3>
                    <p className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-800">
                      {product.price}
                    </p>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {product.note}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="fasilitas" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Fasilitas"
            title="Ruang Nyaman Untuk Semua Ritme"
            description="Tempatnya dibuat jelas terlihat, supaya tamu bisa membayangkan duduk di sana sebelum datang."
          />

          <div className="mt-14 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[440px] overflow-hidden rounded-[2rem] bg-stone-200">
              <Image
                src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1400&q=88"
                alt="Area duduk kafe dengan cahaya alami dan suasana nyaman"
                fill
                sizes="(min-width: 1024px) 52vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {facilities.map((item) => (
                <article
                  key={item.title}
                  className="rounded-3xl border border-stone-200 bg-[#fbfaf6] p-6"
                >
                  <item.icon
                    className="size-6 text-emerald-800"
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 text-xl font-medium text-stone-950">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-stone-600">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-emerald-700">
              Servis
            </p>
            <h2 className="mt-4 text-3xl font-medium leading-[1.22] text-stone-950 sm:text-5xl">
              Kenapa Tamu Suka Kembali
            </h2>
            <p className="mt-5 text-base leading-8 text-stone-600 sm:text-lg">
              Kafe yang nyaman bukan hanya soal interior. Cara menyapa,
              menjelaskan menu, dan menjaga ritme ruangan ikut menentukan.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div
                key={reason}
                className="flex gap-4 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm"
              >
                <span className="mt-1 grid size-7 shrink-0 place-items-center rounded-full bg-emerald-900 text-white">
                  <Check className="size-4" aria-hidden="true" />
                </span>
                <p className="text-base leading-8 text-stone-700">{reason}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="bg-white px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="FAQ"
            title="Yang Sering Ditanyakan"
            description="Jawaban pendek untuk hal yang biasanya menentukan orang jadi datang atau menunda."
          />
          <div className="mt-12 divide-y divide-stone-200 rounded-3xl border border-stone-200 bg-[#fbfaf6]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group p-6 open:bg-white">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium text-stone-950">
                  {faq.question}
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-stone-300 text-stone-500 transition group-open:rotate-45 group-open:border-emerald-800 group-open:text-emerald-800">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-2xl text-base leading-8 text-stone-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="reservasi" className="px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] bg-emerald-950 text-white lg:grid-cols-[1fr_0.82fr]">
          <div className="p-8 sm:p-12 lg:p-16">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-emerald-50">
              <CalendarCheck className="size-4" aria-hidden="true" />
              Reservasi hari ini
            </p>
            <h2 className="mt-7 max-w-xl text-4xl font-medium leading-[1.18] sm:text-6xl">
              Datang Saat Harimu Melambat
            </h2>
            <p className="mt-6 max-w-lg text-base leading-8 text-emerald-50/78 sm:text-lg">
              Pilih meja terang untuk kerja, sofa untuk ngobrol, atau bar seat
              kalau ingin melihat kopi dibuat dari dekat.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/6281234567890"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-medium text-emerald-950 transition hover:bg-emerald-50"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href="https://maps.google.com"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/30 px-6 text-sm font-medium text-white transition hover:bg-white/10"
              >
                <MapPin className="size-4" aria-hidden="true" />
                Arah lokasi
              </a>
            </div>
          </div>
          <div className="relative min-h-[340px] bg-emerald-900">
            <Image
              src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1100&q=88"
              alt="Meja kafe dengan kopi dan pastry untuk reservasi"
              fill
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-stone-200 bg-white px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-full bg-emerald-900 text-white">
                <Coffee className="size-4" aria-hidden="true" />
              </span>
              <span className="text-base font-medium">Lumina Cafe</span>
            </div>
            <p className="mt-3 max-w-md text-sm leading-7 text-stone-500">
              Jl. Sore Tenang No. 18, Jakarta. Buka setiap hari 08.00 - 22.00.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-stone-600">
            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2">
              <Star className="size-4 text-emerald-800" aria-hidden="true" />
              4.8 rating tamu
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-stone-200 px-4 py-2">
              <CupSoda className="size-4 text-emerald-800" aria-hidden="true" />
              24 menu harian
            </span>
          </div>
        </div>
      </footer>
    </main>
  );
}
