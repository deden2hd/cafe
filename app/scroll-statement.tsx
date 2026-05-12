"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const statement =
  "Kopi hangat menunggu. Ruang tenang membuat hari ramai terasa pelan sebentar lagi.";

export function ScrollStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  const characters = useMemo(() => Array.from(statement), []);

  useEffect(() => {
    let frame = 0;
    let isVisible = false;

    const updateProgress = () => {
      const section = sectionRef.current;

      if (!section) {
        return;
      }

      const rect = section.getBoundingClientRect();
      const viewportHeight = window.innerHeight || 1;
      const start = viewportHeight * 0.78;
      const end = viewportHeight * 0.18;
      const nextProgress = (start - rect.top) / (start - end);

      setProgress(Math.min(1, Math.max(0, nextProgress)));
    };

    const loop = () => {
      updateProgress();

      if (isVisible) {
        frame = requestAnimationFrame(loop);
      }
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        cancelAnimationFrame(frame);

        if (isVisible) {
          frame = requestAnimationFrame(loop);
        } else {
          updateProgress();
        }
      },
      { rootMargin: "18% 0px 18% 0px", threshold: 0 },
    );

    updateProgress();
    const section = sectionRef.current;

    if (section) {
      observer.observe(section);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("touchmove", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("touchmove", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#fbfaf6] px-4 py-20 sm:px-6 sm:py-24 lg:px-8 lg:py-28"
      aria-label="Cerita singkat Lumina Cafe"
    >
      <div className="mx-auto max-w-[78rem]">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-balance text-[clamp(1.9rem,4vw,3.8rem)] font-medium leading-[1.12] tracking-normal">
            {characters.map((character, index) => {
              const revealAt = characters.length <= 1 ? 1 : index / (characters.length - 1);
              const isVisible = progress >= revealAt;

              return (
                <span
                  key={`${character}-${index}`}
                  className={
                    isVisible
                      ? "text-stone-950 transition-colors duration-300"
                      : "text-stone-300 transition-colors duration-300"
                  }
                >
                  {character}
                </span>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
