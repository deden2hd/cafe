"use client";

import { useEffect, useState } from "react";
import {
  ArrowRight,
  Armchair,
  ChevronDown,
  Coffee,
  HeartHandshake,
  House,
  Languages,
  MessageCircleQuestionMark,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Image from "next/image";

const navItems = [
  { label: "Home", href: "#home", id: "home", icon: House },
  { label: "Menu", href: "#menu", id: "menu", icon: Coffee },
  { label: "Fasilitas", href: "#fasilitas", id: "fasilitas", icon: Armchair },
  { label: "Layanan", href: "#layanan", id: "layanan", icon: HeartHandshake },
  { label: "FAQ", href: "#faq", id: "faq", icon: MessageCircleQuestionMark },
] satisfies Array<{
  label: string;
  href: string;
  id: string;
  icon: LucideIcon;
}>;

export function Navbar() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        rootMargin: "-28% 0px -58% 0px",
        threshold: [0.12, 0.24, 0.36],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:px-6 lg:px-8">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between rounded-[20px] border border-stone-200 bg-white/94 px-3 shadow-[0_14px_40px_rgba(15,23,42,0.07)] backdrop-blur-xl sm:px-4">
        <a href="#home" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="Lumina Cafe logo"
            width={40}
            height={40}
            className="size-10 object-contain"
          />
          <span className="text-base font-medium tracking-[-0.01em] text-stone-950">
            Lumina Cafe
          </span>
        </a>

        <div className="hidden items-center gap-1 rounded-[16px] bg-stone-50 p-1 text-sm font-medium ring-1 ring-stone-200/70 md:flex">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={
                activeSection === item.id
                  ? "rounded-[12px] bg-white px-3.5 py-2 text-stone-950 shadow-sm ring-1 ring-stone-200/70 transition"
                  : "rounded-[12px] px-3.5 py-2 text-stone-500 transition hover:bg-white/70 hover:text-stone-950"
              }
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            className="hidden h-10 items-center gap-2 rounded-[14px] border border-stone-200 bg-white px-3 text-sm font-medium text-stone-700 transition hover:border-emerald-700 hover:text-emerald-800 sm:inline-flex"
            aria-label="Ganti bahasa"
          >
            <Languages className="size-4" strokeWidth={1.8} aria-hidden="true" />
            ID
            <ChevronDown className="size-3.5" strokeWidth={1.8} aria-hidden="true" />
          </button>
          <a
            href="#reservasi"
            className="inline-flex h-10 items-center gap-2 rounded-[16px] bg-emerald-950 py-1 pl-4 pr-1.5 text-sm font-normal text-white transition hover:bg-emerald-800 sm:pl-5"
          >
            <span className="hidden min-[380px]:inline">Reservasi</span>
            <span className="min-[380px]:hidden">Book</span>
            <span className="grid size-7 place-items-center rounded-full bg-white text-black">
              <ArrowRight className="size-4" strokeWidth={1.8} aria-hidden="true" />
            </span>
          </a>
        </div>
      </nav>

      <nav
        className="fixed inset-x-3 bottom-4 z-40 mx-auto grid max-w-[28rem] grid-cols-5 gap-1 rounded-[24px] border border-stone-200/90 bg-white/92 p-1.5 shadow-[0_18px_54px_rgba(15,23,42,0.14)] backdrop-blur-xl md:hidden"
        aria-label="Navigasi mobile"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <a
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={
                isActive
                  ? "flex min-h-14 flex-col items-center justify-center gap-1 rounded-[18px] bg-[#f4faf3] text-emerald-950 shadow-[inset_0_0_0_1px_rgba(6,78,59,0.08)] transition"
                  : "flex min-h-14 flex-col items-center justify-center gap-1 rounded-[18px] text-stone-500 transition hover:bg-stone-50 hover:text-stone-950"
              }
            >
              <span
                className={
                  isActive
                    ? "grid size-7 place-items-center rounded-full bg-emerald-950 text-white shadow-[0_8px_18px_rgba(6,78,59,0.18)]"
                    : "grid size-7 place-items-center rounded-full bg-stone-50 text-stone-500"
                }
              >
                <Icon className="size-4" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className="text-[0.66rem] font-medium leading-none">
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </header>
  );
}
