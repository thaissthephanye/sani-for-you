import { useState, useEffect, useMemo, useCallback } from 'react';
import { WHATSAPP_NUMBER, GOOGLE_SHEET_CSV_URL, FALLBACK_PRODUCTS } from './data/storeData';
import { formatBRL, parseCSV, mapSheetRowsToProducts } from './utils/helpers';

import TopBar from './components/TopBar';
import Header from './components/Header';
import Hero from './components/Hero';
import CatalogSection from './components/CatalogSection';
import DeliverySection from './components/DeliverySection';
import SizeGuideSection from './components/SizeGuideSection';
import ReviewsSection from './components/ReviewsSection';
import FaqSection from './components/FaqSection';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Toast from './components/Toast';

export default function App() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [statusMessage, setStatusMessage] = useState('');
  const [activeFilter, setActiveFilter] = useState('todos');
  const [selectedSizes, setSelectedSizes] = useState({});
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [modalProduct, setModalProduct] = useState(null);
  const [customerName, setCustomerName] = useState('');
  const [customerLocation, setCustomerLocation] = useState('Solânea - PB (Entrega)');
  const [customerPayment, setCustomerPayment] = useState('Pix (5% OFF)');
  const [toastMessage, setToastMessage] = useState('');

  // Carregamento de fontes
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap';
    document.head.appendChild(link);
    return () => {
      document.head.removeChild(link);
    };
  }, []);

  // Leitura da planilha Google Sheets sem cache
  useEffect(() => {
    let active = true;
    async function loadSheet() {
      if (!GOOGLE_SHEET_CSV_URL) return;
      try {
        const sep = GOOGLE_SHEET_CSV_URL.includes('?') ? '&' : '?';
        const freshUrl = `${GOOGLE_SHEET_CSV_URL}${sep}_cb=${Date.now()}-${Math.floor(Math.random() * 10000)}`;
        const response = await fetch(freshUrl, {
          method: 'GET',
          cache: 'no-store',
          credentials: 'omit',
        });
        if (!response.ok) throw new Error('Erro ao carregar planilha');
        const csvText = await response.text();
        const sheetProducts = mapSheetRowsToProducts(parseCSV(csvText));
        if (active && sheetProducts.length > 0) {
          setProducts(sheetProducts);
          setStatusMessage('');
        }
      } catch {
        if (active) setStatusMessage('Exibindo catálogo local temporariamente.');
      }
    }
    loadSheet();
    return () => {
      active = false;
    };
  }, []);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2600);
  }, []);

  const handleSelectSize = useCallback((productId, size) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  }, []);

  const handleAddToCart = useCallback(
    (product) => {
      const size = selectedSizes[product.id] || product.sizes[0] || 'M';
      setCart((prev) => {
        const idx = prev.findIndex((item) => item.id === product.id && item.size === size);
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], qty: updated[idx].qty + 1 };
          return updated;
        }
        return [...prev, { id: product.id, name: product.name, price: product.price, size, qty: 1 }];
      });
      showToast(`${product.name} (${size}) adicionado à sacola.`);
    },
    [selectedSizes, showToast]
  );

  const handleUpdateQty = useCallback((index, delta) => {
    setCart((prev) => {
      const updated = [...prev];
      const item = updated[index];
      if (!item) return prev;
      const nextQty = item.qty + delta;
      if (nextQty <= 0) updated.splice(index, 1);
      else updated[index] = { ...item, qty: nextQty };
      return updated;
    });
  }, []);

  const handleCheckout = useCallback(() => {
    if (cart.length === 0) {
      showToast('Adicione pelo menos uma peça à sacola.');
      return;
    }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const lines = [
      customerName.trim()
        ? `Olá, SANI FOR YOU! Meu nome é ${customerName.trim()} e quero finalizar meu pedido:`
        : 'Olá, SANI FOR YOU! Quero finalizar meu pedido:',
      '',
      ...cart.map((item) => `• ${item.qty}x ${item.name} (Tam. ${item.size}) - ${formatBRL(item.price * item.qty)}`),
      '',
      `Subtotal: ${formatBRL(subtotal)}`,
      `No Pix (5% OFF): ${formatBRL(subtotal * 0.95)}`,
      `Entrega/Retirada: ${customerLocation}`,
      `Pagamento: ${customerPayment}`,
    ];
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, [cart, customerName, customerLocation, customerPayment, showToast]);

  const openWhatsApp = useCallback((message) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }, []);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  return (
    <div
      className="min-h-screen bg-[#FCF8F3] text-[#0B2447] antialiased selection:bg-[#F2B8B8] selection:text-[#0B2447]"
      style={{ fontFamily: "'Montserrat', system-ui, sans-serif" }}
    >
      <style>{`
        .font-serif { font-family: 'Playfair Display', Georgia, serif; }
        details summary::-webkit-details-marker { display: none; }
      `}</style>

      <TopBar />
      <Header cartCount={cartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        <Hero />
        <CatalogSection
          products={products}
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          selectedSizes={selectedSizes}
          onSelectSize={handleSelectSize}
          onOpenModal={setModalProduct}
          onAddToCart={handleAddToCart}
          statusMessage={statusMessage}
        />
        <DeliverySection />
        <SizeGuideSection />
        <ReviewsSection />
        <FaqSection />
      </main>

      <Footer onWhatsAppClick={() => openWhatsApp('Olá, SANI FOR YOU! Preciso de ajuda com um pedido.')} />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        customerName={customerName}
        onCustomerNameChange={setCustomerName}
        customerLocation={customerLocation}
        onCustomerLocationChange={setCustomerLocation}
        customerPayment={customerPayment}
        onCustomerPaymentChange={setCustomerPayment}
        onCheckout={handleCheckout}
      />

      <ProductModal
        product={modalProduct}
        activeSize={modalProduct ? selectedSizes[modalProduct.id] || modalProduct.sizes[0] || 'M' : 'M'}
        onSelectSize={handleSelectSize}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <FloatingWhatsApp onClick={() => openWhatsApp('Olá, SANI FOR YOU! Tenho uma dúvida sobre as peças.')} />
      <Toast message={toastMessage} />
    </div>
  );
}