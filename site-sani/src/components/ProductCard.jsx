import { formatBRL } from '../utils/helpers';

export default function ProductCard({ product, activeSize, onSelectSize, onOpenModal, onAddToCart }) {
  return (
    <article className="group flex flex-col bg-white">
      {product.image ? (
        <div
          onClick={() => onOpenModal(product)}
          className="relative aspect-[4/5] bg-[#FCF8F3] overflow-hidden cursor-pointer"
        >
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
          {product.badge && (
            <span className="absolute top-3 left-3 px-2 py-0.5 bg-[#FCF8F3]/95 text-[#0B2447] text-[10px] font-semibold tracking-wide">
              {product.badge}
            </span>
          )}
        </div>
      ) : (
        <div
          onClick={() => onOpenModal(product)}
          className={`relative aspect-[4/5] bg-gradient-to-br ${product.gradient} p-5 flex flex-col justify-between cursor-pointer`}
        >
          {product.badge ? (
            <span className="self-start px-2 py-0.5 bg-[#FCF8F3]/95 text-[#0B2447] text-[10px] font-semibold tracking-wide">
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          <div className="text-[#FCF8F3]">
            <div className="text-[10px] uppercase tracking-[0.22em] text-[#E5B24C] font-semibold">SANI FOR YOU</div>
            <div className="font-serif text-xl font-bold mt-1">{product.name}</div>
          </div>
        </div>
      )}

      <div className="pt-4 flex-1 flex flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <h3
            onClick={() => onOpenModal(product)}
            className="font-serif text-[17px] font-bold text-[#0B2447] cursor-pointer hover:underline"
          >
            {product.name}
          </h3>
          {product.colorLabel && (
            <span className="text-[10px] uppercase tracking-wider text-[#0B2447]/50 shrink-0">
              {product.colorLabel}
            </span>
          )}
        </div>

        {product.description && (
          <p className="text-xs text-[#0B2447]/65 mt-1.5 leading-relaxed line-clamp-2">{product.description}</p>
        )}

        <div className="mt-4 pt-3.5 border-t border-[#DFD3C3]/60 flex flex-wrap gap-1.5">
          {product.sizes.map((size) => {
            const isSelected = size === activeSize;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onSelectSize(product.id, size)}
                className={`min-w-[34px] px-2.5 py-1 border text-[11px] font-semibold transition-colors cursor-pointer ${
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

        <div className="mt-4 flex items-end justify-between gap-3">
          <div>
            <div className="text-lg font-bold text-[#0B2447] leading-none">{formatBRL(product.price)}</div>
            <div className="text-[11px] text-emerald-700 font-semibold mt-1">
              {formatBRL(product.price * 0.95)} no Pix
            </div>
          </div>
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="px-4 py-2.5 bg-[#0B2447] text-[#FCF8F3] text-[11px] font-semibold uppercase tracking-wider hover:bg-[#0B2447]/90 transition-colors cursor-pointer"
          >
            Adicionar
          </button>
        </div>
      </div>
    </article>
  );
}