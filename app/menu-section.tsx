"use client";

import { useState } from "react";
import Image from "next/image";
import { Coffee } from "lucide-react";
import { menuFilters, menuProducts } from "./data/menu";

function MenuCard({ product }: { product: (typeof menuProducts)[number] }) {
  return (
    <article className="group overflow-hidden rounded-[28px] border border-[rgba(16,25,20,0.08)] bg-white p-4 shadow-[0_18px_42px_rgba(16,25,20,0.06)] transition-all duration-[350ms] hover:-translate-y-1 hover:border-[rgba(16,25,20,0.1)] hover:shadow-[0_20px_42px_rgba(16,25,20,0.08)]">
      <div className="relative aspect-[1.08/1] overflow-hidden rounded-[24px] bg-[#f6f8f5]">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
          className="object-cover saturate-[0.92] contrast-[0.96] brightness-[1.02] transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {product.badge && (
          <span className="absolute left-[14px] top-[14px] inline-flex min-h-[24px] items-center rounded-full border border-[rgba(16,25,20,0.08)] bg-white/94 px-2 text-[0.64rem] font-bold uppercase tracking-[0.08em] text-[rgba(16,25,20,0.76)] shadow-[0_8px_18px_rgba(16,25,20,0.05)]">
            {product.badge}
          </span>
        )}
      </div>

      <div className="grid gap-[10px] px-1 pb-[6px] pt-[18px]">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[1.16rem] font-semibold leading-[1.3] tracking-[-0.02em] text-[#101914]">
            {product.name}
          </h3>
          <span className="inline-flex shrink-0 items-center justify-center rounded-[12px] bg-[#edf4ea] px-3 py-1.5 text-[0.9rem] font-bold text-[#163d2e] whitespace-nowrap">
            {product.price}
          </span>
        </div>
        <p className="text-[0.94rem] leading-[1.72] text-[rgba(81,97,88,0.9)]">
          {product.note}
        </p>
      </div>
    </article>
  );
}

export function MenuSegmentedControl({
  active,
  onChange,
}: {
  active: string;
  onChange: (filter: string) => void;
}) {
  return (
    <div
      className="mt-6 inline-flex flex-wrap items-center gap-[6px] rounded-full border border-[rgba(16,25,20,0.06)] bg-[#edf4ea]/96 p-[5px] shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]"
      role="toolbar"
      aria-label="Filter menu pilihan"
    >
      {menuFilters.map((filter) => (
        <button
          key={filter}
          type="button"
          onClick={() => onChange(filter)}
          aria-pressed={active === filter}
          className={`inline-flex min-h-[36px] items-center justify-center rounded-full border px-[14px] text-[0.88rem] font-semibold tracking-[-0.01em] transition-all duration-[350ms] ${
            active === filter
              ? "border-[rgba(16,25,20,0.06)] bg-white text-[#101914] shadow-[0_8px_18px_rgba(16,25,20,0.06)]"
              : "border-transparent bg-transparent text-[rgba(16,25,20,0.64)] hover:text-[#163d2e]"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export function MenuGrid({ active }: { active: string }) {
  const filtered =
    active === "All"
      ? menuProducts
      : menuProducts.filter((product) => product.category === active);

  return (
    <div
      id="menu-list"
      className="relative mt-14 grid scroll-mt-28 gap-[26px] sm:grid-cols-2 lg:grid-cols-3"
    >
      {filtered.map((product) => (
        <MenuCard key={product.name} product={product} />
      ))}
    </div>
  );
}

export function MenuSectionContent() {
  const [active, setActive] = useState("All");

  return (
    <div className="relative z-10 mx-auto max-w-7xl">
      <div className="relative grid gap-8 lg:grid-cols-[minmax(0,48%)_minmax(0,52%)] lg:items-start">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-900/10 bg-white/70 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-emerald-900 shadow-sm">
            <Coffee className="size-4" aria-hidden="true" />
            Menu
          </p>
          <h2 className="mt-5 max-w-xl text-3xl font-medium leading-[1.1] tracking-normal text-stone-950 sm:text-4xl lg:text-5xl">
            Menu Jelas, Rasa Tetap Hangat
          </h2>
        </div>

        <div className="max-w-2xl lg:ml-auto">
          <p className="text-base leading-8 text-stone-600 sm:text-lg">
            Produk jadi pusat perhatian: foto nyata, bahan utama, dan harga
            terlihat sejak awal. Tamu bisa memilih tanpa menebak rasa, ukuran,
            atau suasana yang akan mereka dapat.
          </p>
          <MenuSegmentedControl active={active} onChange={setActive} />
        </div>
      </div>

      <MenuGrid active={active} />
    </div>
  );
}
