import BrandSymbol from './BrandSymbol';

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden border-b border-[#DFD3C3]/70 bg-[#FCF8F3]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-3 mb-5">
              <span className="h-[1px] w-8 bg-[#E5B24C]" />
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#0B2447]/65">
                Solânea • Paraíba
              </p>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[62px] font-bold text-[#0B2447] leading-[1.05] tracking-tight">
              Vista sua força.
              <br />
              <span className="italic font-medium text-[#0B2447]/90">Brilhe no seu ritmo.</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base text-[#0B2447]/75 leading-relaxed max-w-lg">
              Moda fitness selecionada para oferecer conforto, firmeza e segurança em cada treino.
              Monte sua sacola online e combine entrega ou retirada direto pelo WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#catalogo"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0B2447] text-[#FCF8F3] text-xs sm:text-sm font-semibold tracking-wide hover:bg-[#0B2447]/90 transition-colors"
              >
                <span>Explorar catálogo</span>
                <svg className="w-4 h-4 text-[#E5B24C]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#medidas"
                className="inline-flex items-center px-6 py-3.5 border border-[#0B2447]/25 text-[#0B2447] text-xs sm:text-sm font-semibold tracking-wide hover:border-[#0B2447] hover:bg-white transition-colors"
              >
                Guia de medidas
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative bg-[#0B2447] text-[#FCF8F3] p-8 sm:p-10 border border-[#0B2447]">
              <div className="absolute top-0 right-0 w-24 h-24 border-l border-b border-[#FCF8F3]/10" />
              <div className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.26em] text-[#F2B8B8] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E5B24C]" />
                <span>Loja online local</span>
              </div>

              <div className="flex items-center justify-center py-4">
                <BrandSymbol className="w-36 h-24" mountainColor="#FCF8F3" gradId="sunGradHero" />
              </div>

              <div className="mt-6 pt-6 border-t border-[#FCF8F3]/15 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-[#E5B24C] font-semibold uppercase tracking-wider text-[10px]">Pagamento</div>
                  <div className="text-[#FCF8F3]/90 mt-1">5% OFF no Pix ou 3x s/ juros</div>
                </div>
                <div>
                  <div className="text-[#E5B24C] font-semibold uppercase tracking-wider text-[10px]">Cidades atendidas</div>
                  <div className="text-[#FCF8F3]/90 mt-1">Solânea e região</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}