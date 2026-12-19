import { REVIEWS } from '../data/storeData';

export default function ReviewsSection() {
  return (
    <section id="avaliacoes" className="py-16 sm:py-24 bg-[#FCEEEE]/55 border-b border-[#DFD3C3]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="mb-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0B2447]/55 mb-1.5">Depoimentos</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B2447] tracking-tight">
            Quem já treina de Sani
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((review) => (
            <blockquote key={review.author} className="bg-white border border-[#DFD3C3]/70 p-7 flex flex-col justify-between">
              <div>
                <div className="text-[#E5B24C] text-sm tracking-widest mb-4">★★★★★</div>
                <p className="text-sm text-[#0B2447]/80 leading-relaxed">{review.text}</p>
              </div>
              <footer className="mt-6 pt-4 border-t border-[#DFD3C3]/50 flex items-center justify-between text-xs">
                <span className="font-bold text-[#0B2447]">{review.author}</span>
                <span className="text-[#0B2447]/55">{review.city}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}