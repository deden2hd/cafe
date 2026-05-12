import Image from "next/image";
import { ArrowUpRight, Clock, MapPin, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { InstagramIcon } from "../components/instagram-icon";
import { cafeInfo } from "../data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-stone-200 bg-[#fbfaf6] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)_auto] lg:items-start">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/images/logo.png"
                alt="Lumina Cafe logo"
                width={44}
                height={44}
                className="size-11 object-contain"
              />
              <span className="text-[1.35rem] font-medium tracking-tight text-stone-950">
                {cafeInfo.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm font-medium leading-6 text-stone-700">
              {cafeInfo.tagline}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <FooterContactItem icon={MapPin} label="Alamat" text={cafeInfo.address} />
            <FooterContactItem icon={MessageCircle} label="WhatsApp" text={cafeInfo.whatsapp} />
            <FooterContactItem icon={Clock} label="Jam" text={cafeInfo.hours} />
          </div>

          <div className="flex flex-wrap gap-3 lg:justify-end">
            <a
              href={cafeInfo.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[16px] border border-stone-200 bg-white px-4 text-sm font-medium text-stone-700 transition hover:border-emerald-800 hover:text-emerald-900"
            >
              <InstagramIcon className="size-4" />
              Instagram
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-7 flex flex-col gap-3 border-t border-stone-200 pt-5 text-sm text-stone-400 md:flex-row md:items-center md:justify-between">
          <p>&copy; 2026 {cafeInfo.name}. All rights reserved.</p>
          <nav className="flex flex-wrap gap-x-4 gap-y-2">
            <a className="transition hover:text-emerald-800" href="#home">
              Home
            </a>
            <a className="transition hover:text-emerald-800" href="#menu">
              Menu
            </a>
            <a className="transition hover:text-emerald-800" href="#fasilitas">
              Fasilitas
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

function FooterContactItem({
  icon: Icon,
  label,
  text,
}: {
  icon: LucideIcon;
  label: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="flex size-9 shrink-0 items-center justify-center rounded-[14px] border border-stone-200 bg-white text-emerald-800">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <p className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-stone-400">
          {label}
        </p>
        <p className="mt-1 text-sm leading-6 text-stone-600">{text}</p>
      </div>
    </div>
  );
}
