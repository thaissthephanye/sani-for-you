import { useMemo } from 'react';
import { formatBRL } from '../utils/helpers';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  customerName,
  onCustomerNameChange,
  customerLocation,
  onCustomerLocationChange,
  customerPayment,
  onCustomerPaymentChange,
  onCheckout,
}) {
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  return (
    <>
      {isOpen && <div onClick={onClose} className="fixed inset-0 bg-[#0B2447]/50 z-40" />}

      <aside
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-[#FCF8F3] z-50 transition-transform duration-300 flex flex-col shadow-2xl border-l border-[#DFD3C3] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-5 border-b border-[#DFD3C3]/70 bg-white flex items-center justify-between">
          <div>
            <h2 className="font-serif text-lg font-bold text-[#0B2447]">Sua sacola</h2>
            <p className="text-[11px] text-[#0B2447]/60">Finalize pelo WhatsApp</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar sacola"
            className="p-2 text-[#0B2447]/70 hover:text-[#0B2447] cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-14 text-[#0B2447]/60 text-sm">
              <p>Sua sacola está vazia.</p>
              <p className="text-xs mt-1 text-[#0B2447]/45">Escolha uma peça no catálogo para começar.</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.id}-${item.size}`}
                className="bg-white border border-[#DFD3C3]/60 p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#0B2447] truncate">{item.name}</div>
                  <div className="text-[11px] text-[#0B2447]/60">
                    Tamanho {item.size} • {formatBRL(item.price)}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onUpdateQty(idx, -1)}
                    className="w-7 h-7 border border-[#DFD3C3] text-[#0B2447] text-xs font-bold hover:border-[#0B2447] cursor-pointer"
                  >
                    -
                  </button>
                  <span className="text-xs font-bold w-4 text-center">{item.qty}</span>
                  <button
                    type="button"
                    onClick={() => onUpdateQty(idx, 1)}
                    className="w-7 h-7 border border-[#DFD3C3] text-[#0B2447] text-xs font-bold hover:border-[#0B2447] cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-5 bg-white border-t border-[#DFD3C3]/70 space-y-3.5">
          <div>
            <label htmlFor="customer-name" className="block text-xs font-bold text-[#0B2447] mb-1">
              Seu nome <span className="font-normal text-[#0B2447]/50">(opcional)</span>
            </label>
            <input
              id="customer-name"
              type="text"
              value={customerName}
              onChange={(e) => onCustomerNameChange(e.target.value)}
              placeholder="Ex.: Camila"
              className="w-full px-3.5 py-2 border border-[#DFD3C3] bg-[#FCF8F3]/40 text-sm text-[#0B2447] placeholder:text-[#0B2447]/40 focus:outline-none focus:ring-2 focus:ring-[#E5B24C]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="customer-location" className="block text-xs font-bold text-[#0B2447] mb-1">
                Entrega ou retirada
              </label>
              <select
                id="customer-location"
                value={customerLocation}
                onChange={(e) => onCustomerLocationChange(e.target.value)}
                className="w-full px-3 py-2 border border-[#DFD3C3] bg-[#FCF8F3]/40 text-xs text-[#0B2447] font-medium focus:outline-none focus:ring-2 focus:ring-[#E5B24C]"
              >
                <option value="Solânea - PB (Entrega)">Solânea - PB (Entrega)</option>
                <option value="Solânea - PB (Retirada a combinar)">Solânea - PB (Retirada)</option>
                <option value="Bananeiras - PB">Bananeiras - PB</option>
                <option value="Serraria - PB">Serraria - PB</option>
                <option value="Guarabira - PB">Guarabira - PB</option>
              </select>
            </div>

            <div>
              <label htmlFor="customer-payment" className="block text-xs font-bold text-[#0B2447] mb-1">
                Pagamento
              </label>
              <select
                id="customer-payment"
                value={customerPayment}
                onChange={(e) => onCustomerPaymentChange(e.target.value)}
                className="w-full px-3 py-2 border border-[#DFD3C3] bg-[#FCF8F3]/40 text-xs text-[#0B2447] font-medium focus:outline-none focus:ring-2 focus:ring-[#E5B24C]"
              >
                <option value="Pix (5% OFF)">Pix (5% OFF)</option>
                <option value="Cartão em até 3x sem juros">Cartão (até 3x s/ juros)</option>
              </select>
            </div>
          </div>

          <div className="space-y-1 text-sm pt-1">
            <div className="flex justify-between text-[#0B2447]/80">
              <span>Subtotal</span>
              <span className="font-bold text-[#0B2447]">{formatBRL(subtotal)}</span>
            </div>
            <div className="flex justify-between text-xs text-emerald-700 font-medium">
              <span>No Pix (5% OFF)</span>
              <span>{formatBRL(subtotal * 0.95)}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onCheckout}
            className="w-full py-3 bg-[#0B2447] text-[#FCF8F3] font-semibold text-sm hover:bg-[#0B2447]/90 transition-colors cursor-pointer"
          >
            Enviar pedido no WhatsApp
          </button>
        </div>
      </aside>
    </>
  );
}