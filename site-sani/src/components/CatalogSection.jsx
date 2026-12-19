import { useMemo } from 'react';
import { CATEGORIES } from '../data/storeData';
import { normalizeText } from '../utils/helpers';
import ProductCard from './ProductCard';

export default function CatalogSection({
  products,
  activeFilter,
  onFilterChange,
  selectedSizes,
  onSelectSize,
  onOpenModal,
  onAddToCart,
  statusMessage,
}) {
  const filtered = useMemo(() => {
    if (activeFilter === 'todos') return products;
    return products.filter((p) => normalizeText(p.category) === activeFilter);
  }, [products, activeFilter]);

  return (
    <section id="catalogo" className="py-16 sm:py-24 bg-white border-b border-[#DFD3C3]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-7 border-b border-[#DFD3C3]/70">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#0B2447]/50 mb-1.5">
              Coleção disponível
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B2447] tracking-tight">Catálogo</h2>
            <p className="text-xs sm:text-sm text-[#0B2447]/60 mt-1.5">Toque na foto para abrir os detalhes da peça.</p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onFilterChange(cat.id)}
                  className={`px-4 py-2 text-[11px] font-semibold uppercase tracking-wider border transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#0B2447] bg-[#0B2447] text-[#FCF8F3]'
                      : 'border-[#DFD3C3] bg-[#FCF8F3]/60 text-[#0B2447] hover:border-[#0B2447]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {filtered.length === 0 ? (
            <p className="col-span-full text-center text-sm text-[#0B2447]/60 py-10">
              Nenhuma peça encontrada nessa categoria.
            </p>
          ) : (
            filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                activeSize={selectedSizes[product.id] || product.sizes[0] || 'M'}
                onSelectSize={onSelectSize}
                onOpenModal={onOpenModal}
                onAddToCart={onAddToCart}
              />
            ))
          )}
        </div>

        {statusMessage && <div className="mt-8 text-center text-xs text-[#0B2447]/50">{statusMessage}</div>}
      </div>
    </section>
  );
}