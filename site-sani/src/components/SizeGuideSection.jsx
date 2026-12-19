import { SIZE_GUIDE } from '../data/storeData';

export default function SizeGuideSection() {
  return (
    <section id="medidas" className="py-16 sm:py-24 bg-white border-b border-[#DFD3C3]/70">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0B2447]/50 mb-1.5">Caimento</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B2447] tracking-tight">Guia de medidas</h2>
          </div>
          <p className="text-xs sm:text-sm text-[#0B2447]/65 max-w-xs">
            Medidas aproximadas em centímetros para orientar sua escolha.
          </p>
        </div>

        <div className="overflow-x-auto border border-[#DFD3C3]/80 bg-[#FCF8F3]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead className="bg-[#0B2447] text-[#FCF8F3] text-[11px] uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-5 font-semibold">Tamanho</th>
                <th className="py-3.5 px-5 font-semibold">Veste</th>
                <th className="py-3.5 px-5 font-semibold">Busto (cm)</th>
                <th className="py-3.5 px-5 font-semibold">Cintura (cm)</th>
                <th className="py-3.5 px-5 font-semibold">Quadril (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#DFD3C3]/60 text-[#0B2447]/85">
              {SIZE_GUIDE.map((row, idx) => (
                <tr key={row.size} className={`${idx % 2 === 1 ? 'bg-white' : ''} hover:bg-[#FCEEEE]/40 transition-colors`}>
                  <td className="py-3.5 px-5 font-bold text-[#0B2447]">{row.size}</td>
                  <td className="py-3.5 px-5">{row.fits}</td>
                  <td className="py-3.5 px-5">{row.bust}</td>
                  <td className="py-3.5 px-5">{row.waist}</td>
                  <td className="py-3.5 px-5">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}