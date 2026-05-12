"use client";

import { useEffect, useRef, useState } from "react";
import { Star } from "lucide-react";

const ROTATION_MS = 3600;

const trustItems = [
  {
    title: "4.8 rating tamu",
    text: "Dari tamu yang datang untuk kopi, kerja ringan, dan ngobrol sore.",
  },
  {
    title: "Favorit jam pagi",
    text: "Banyak dipilih untuk mulai hari sebelum kantor dan kelas.",
  },
  {
    title: "Menu jelas",
    text: "Harga, rasa, dan rekomendasi dibuat mudah dibaca sebelum pesan.",
  },
];

export function TrustSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const startedAtRef = useRef(0);
  const activeItem = trustItems[activeIndex];

  useEffect(() => {
    let frame = 0;
    startedAtRef.current = performance.now();

    const tick = (now: number) => {
      const nextProgress = Math.min(1, (now - startedAtRef.current) / ROTATION_MS);

      setProgress(nextProgress);

      if (nextProgress >= 1) {
        startedAtRef.current = now;
        setProgress(0);
        setActiveIndex((current) => (current + 1) % trustItems.length);
      }

      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, []);

  const selectItem = (index: number) => {
    setActiveIndex(index);
    startedAtRef.current = performance.now();
    setProgress(0);
  };

  return (
    <section
      className="bg-[#fbfaf6] px-4 pb-10 sm:px-6 sm:pb-12 lg:px-8"
      aria-label="Kepercayaan tamu Lumina Cafe"
    >
      <div className="mx-auto max-w-5xl border-y border-stone-200 py-6 sm:py-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.78fr)] lg:items-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-stone-400">
              Kata tamu kami
            </p>
            <blockquote className="mt-3 max-w-2xl text-[1.65rem] font-medium leading-[1.16] text-stone-950 sm:text-3xl lg:text-[2.15rem]">
              <span key={activeItem.title} className="trust-copy-transition block">
                &quot;{activeItem.text}&quot;
              </span>
            </blockquote>
          </div>

          <div className="divide-y divide-stone-200">
            {trustItems.map((item, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  type="button"
                  onClick={() => selectItem(index)}
                  key={item.title}
                  className="group w-full py-3 text-left sm:py-3.5"
                  aria-pressed={isActive}
                >
                  <span
                    className={
                      isActive
                        ? "grid gap-3 min-[420px]:grid-cols-[auto_minmax(0,1fr)] min-[420px]:items-center"
                        : "block"
                    }
                  >
                    {isActive ? (
                      <span className="trust-tab-transition grid size-10 place-items-center rounded-full bg-emerald-950 text-white">
                        <Star className="size-4 fill-current" aria-hidden="true" />
                      </span>
                    ) : null}
                    <span className="min-w-0">
                      <span
                        className={
                          isActive
                            ? "trust-tab-transition block text-lg font-medium text-stone-950 sm:text-xl"
                            : "block text-lg font-medium text-stone-400 transition group-hover:text-stone-600 sm:text-xl"
                        }
                      >
                        {item.title}
                      </span>
                      {isActive ? (
                        <span className="trust-tab-transition mt-1 block max-w-md text-sm leading-6 text-stone-500">
                          {item.text}
                        </span>
                      ) : null}
                    </span>
                  </span>

                  {isActive ? (
                    <span className="mt-3 block h-0.5 overflow-hidden bg-stone-200">
                      <span
                        key={item.title}
                        className="block h-full origin-left bg-stone-950"
                        style={{ transform: `scaleX(${progress})` }}
                      />
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
