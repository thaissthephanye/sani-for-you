export default function Footer({ onWhatsAppClick }) {
  return (
    <footer className="bg-[#0B2447] text-[#FCF8F3] pt-14 pb-10 px-5 sm:px-8 border-t-4 border-[#E5B24C]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="font-serif text-2xl font-bold tracking-[0.14em] text-[#FCF8F3]">SANI FOR YOU</div>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="h-[1px] w-4 bg-[#F2B8B8]" />
            <span className="text-[10px] tracking-[0.28em] text-[#F2B8B8] uppercase">
              Moda Fitness • Solânea • Paraíba
            </span>
          </div>
          <p className="text-xs text-[#FCF8F3]/70 mt-3 max-w-sm leading-relaxed">
            Entregas em Solânea, Bananeiras, Serraria e Guarabira.
          </p>
        </div>

        <button
          type="button"
          onClick={onWhatsAppClick}
          className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#FCF8F3] text-[#0B2447] text-xs font-bold uppercase tracking-wider hover:bg-[#FCEEEE] transition-colors cursor-pointer"
        >
          <span>Falar no WhatsApp</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-[#FCF8F3]/15 text-[11px] text-[#FCF8F3]/55 flex flex-col sm:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} SANI FOR YOU. Todos os direitos reservados.</span>
        <span className="italic font-serif text-[#FCF8F3]/70">Vista sua força. Brilhe no seu ritmo.</span>
      </div>
    </footer>
  );
}
