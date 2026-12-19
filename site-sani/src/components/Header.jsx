import { useState } from 'react';
import BrandLogo from './BrandLogo';

export default function Header({ cartCount, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-[#FCF8F3]/95 backdrop-blur-md border-b border-[#DFD3C3]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4">
        <BrandLogo />

        <nav className="hidden md:flex items-center gap-7 text-xs font-semibold tracking-wider uppercase text-[#0B2447]/80">
          <a href="#catalogo" className="hover:text-[#0B2447] transition-colors">Catálogo</a>
          <a href="#entrega" className="hover:text-[#0B2447] transition-colors">Entrega</a>
          <a href="#medidas" className="hover:text-[#0B2447] transition-colors">Medidas</a>
          <a href="#faq" className="hover:text-[#0B2447] transition-colors">Dúvidas</a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 bg-[#0B2447] text-[#FCF8F3] text-xs font-semibold tracking-wide hover:bg-[#0B2447]/90 transition-colors cursor-pointer"
          >
            <svg className="w-4 h-4 text-[#E5B24C]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <span>Sacola</span>
            <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1 bg-[#E5B24C] text-[#0B2447] text-[11px] font-bold">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir menu"
            className="md:hidden p-2 border border-[#DFD3C3] text-[#0B2447] hover:bg-white cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-[#DFD3C3]/60 bg-[#FCF8F3] px-5 py-4 space-y-3 text-sm font-medium text-[#0B2447]">
          <a href="#catalogo" onClick={() => setMenuOpen(false)} className="block py-1">Catálogo</a>
          <a href="#entrega" onClick={() => setMenuOpen(false)} className="block py-1">Entrega e pagamento</a>
          <a href="#medidas" onClick={() => setMenuOpen(false)} className="block py-1">Guia de medidas</a>
          <a href="#faq" onClick={() => setMenuOpen(false)} className="block py-1">Perguntas frequentes</a>
        </div>
      )}
    </header>
  );
}