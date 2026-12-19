import { formatBRL } from '../utils/helpers';

export default function ProductModal({ product, activeSize, onSelectSize, onClose, onAddToCart }) {
  if (!product) return null;

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[55] flex items-center justify-center p-4 bg-[#0B2447]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-2xl bg-[#FCF8F3] border border-[#DFD3C3] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 max-h-[90vh]">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-[#FCF8F3]/95 border border-[#DFD3C3] text-[#0B2447] flex items-center justify-center hover:bg-white cursor-pointer"
          aria-label="Fechar detalhes"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="bg-white aspect-[4/5] md:aspect-auto md:h-full overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover object-top" />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${product.gradient} p-6 flex flex-col justify-end text-[#FCF8F3]`}>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#E5B24C] font-semibold">SANI FOR YOU</div>
              <div className="font-serif text-2xl font-bold mt-1">{product.name}</div>
            </div>
          )}
        </div>

        <div className="p-6 flex flex-col justify-between overflow-y-auto">
          <div>
            {product.badge && (
              <div className="inline-block px-2 py-0.5 bg-[#FCEEEE] text-[#0B2447] text-[10px] font-semibold tracking-wide mb-2.5">
                {product.badge}
              </div>
            )}
            <h3 className="font-serif text-2xl font-bold text-[#0B2447] leading-tight">{product.name}</h3>
            {product.colorLabel && <div className="text-xs text-[#0B2447]/60 mt-1">Cor: {product.colorLabel}</div>}

            <div className="mt-4">
              <div className="text-xl font-bold text-[#0B2447]">{formatBRL(product.price)}</div>
              <div className="text-xs font-medium text-emerald-700">
                {formatBRL(product.price * 0.95)} no Pix (5% OFF) • até 3x sem juros
              </div>
            </div>

            {product.description && (
              <p className="mt-4 text-xs sm:text-sm text-[#0B2447]/75 leading-relaxed">{product.description}</p>
            )}

            <div className="mt-5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#0B2447]/70 mb-2">
                Escolha o tamanho
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size === activeSize;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => onSelectSize(product.id, size)}
                      className={`min-w-[38px] px-3 py-1.5 border text-xs font-semibold transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#0B2447] text-[#FCF8F3] border-[#0B2447]'
                          : 'bg-white text-[#0B2447] border-[#DFD3C3] hover:border-[#0B2447]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#DFD3C3]/60 space-y-1.5 text-[11px] text-[#0B2447]/65">
              <p>• Lavar à mão ou no modo delicado com sabão neutro.</p>
              <p>• Secar à sombra para preservar a cor e a elasticidade.</p>
              <p>• Troca em até 7 dias corridos (peça sem uso e com etiqueta).</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToCart(product);
              onClose();
            }}
            className="mt-6 w-full py-3 bg-[#0B2447] text-[#FCF8F3] font-semibold text-sm hover:bg-[#0B2447]/90 transition-colors cursor-pointer"
          >
            Adicionar à sacola
          </button>
        </div>
      </div>
    </div>
  );
}