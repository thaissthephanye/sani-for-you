import { FAQ_ITEMS } from '../data/storeData';

export default function FaqSection() {
  return (
    <section id="faq" className="py-16 sm:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <div className="mb-10 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0B2447]/50 mb-1.5">Atendimento</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B2447] tracking-tight">
            Perguntas frequentes
          </h2>
        </div>

        <div className="divide-y divide-[#DFD3C3]/80 border-t border-b border-[#DFD3C3]/80">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-bold text-[#0B2447]">
                <span>{item.question}</span>
                <span className="w-7 h-7 shrink-0 border border-[#DFD3C3] flex items-center justify-center text-base font-normal text-[#0B2447] group-open:bg-[#0B2447] group-open:text-[#FCF8F3] group-open:border-[#0B2447] transition-colors">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-[#0B2447]/75 leading-relaxed pr-8">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}