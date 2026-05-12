import { faqs, cafeInfo } from "../data/site";

export function FaqSection() {
  return (
    <section id="faq" className="bg-white px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[78rem]">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-24">
          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-3 text-[0.84rem] font-medium uppercase tracking-[0.18em] text-emerald-800">
              <span className="h-px w-8 bg-emerald-300" />
              <span>FAQ&apos;S</span>
            </div>
            <h2 className="mt-5 max-w-[17ch] text-3xl font-medium leading-[1.22] tracking-[-0.02em] text-stone-950 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Pertanyaan dan{" "}
              <span className="bg-gradient-to-r from-emerald-900 to-lime-500 bg-clip-text text-transparent">
                jawaban
              </span>{" "}
              yang sering ditanyakan
            </h2>
            <p className="mt-5 max-w-md text-base leading-8 text-stone-600 sm:text-lg">
              Beberapa hal yang paling sering ditanyakan tamu kami rangkum di
              sini agar kamu bisa merasa lebih siap sebelum reservasi atau
              datang ke kafe.
            </p>
            <div className="mt-8">
              <p className="text-sm font-medium tracking-[0.08em] text-stone-500">
                Ada pertanyaan lain?
              </p>
              <a
                className="mt-3 inline-flex text-lg font-medium text-emerald-800 transition hover:text-emerald-950"
                href={`mailto:${cafeInfo.email}`}
              >
                {cafeInfo.email}
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-[2rem] border border-stone-200 bg-white px-6 shadow-[0_20px_52px_rgba(15,23,42,0.05)] sm:px-8">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group border-b border-stone-200 py-1 last:border-b-0"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-5 py-6 text-left">
                    <span className="pr-2 text-base font-medium leading-7 text-stone-950 sm:text-[1.06rem]">
                      {faq.question}
                    </span>
                    <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-[#f8faf7] text-emerald-800 transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="pb-6 pr-14 text-sm leading-7 text-stone-600 sm:text-base">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

