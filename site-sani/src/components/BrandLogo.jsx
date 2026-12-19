import BrandSymbol from './BrandSymbol';

export default function BrandLogo() {
  return (
    <a href="#inicio" className="inline-flex items-center gap-3 shrink-0" aria-label="SANI FOR YOU - Início">
      <BrandSymbol className="w-12 h-9 sm:w-14 sm:h-10 shrink-0" gradId="sunGradHeader" />
      <div className="flex flex-col items-center leading-none">
        <span className="font-serif text-xl sm:text-2xl font-bold tracking-[0.12em] text-[#0B2447] flex items-center">
          S
          <span className="relative inline-block mx-[0.02em]">
            A
            <span className="absolute left-1/2 bottom-[0.16em] -translate-x-1/2 w-[0.26em] h-[0.26em] bg-[#E5B24C] rotate-45 block" />
          </span>
          NI
        </span>
        <div className="flex items-center gap-1.5 mt-1 w-full justify-center">
          <span className="h-[1px] w-3 bg-[#F2B8B8]" />
          <span className="text-[8.5px] sm:text-[9px] font-semibold tracking-[0.28em] text-[#0B2447]/85">FOR YOU</span>
          <span className="h-[1px] w-3 bg-[#F2B8B8]" />
        </div>
        <span className="text-[7px] tracking-[0.34em] text-[#0B2447]/55 mt-0.5">MODA FITNESS</span>
      </div>
    </a>
  );
}
