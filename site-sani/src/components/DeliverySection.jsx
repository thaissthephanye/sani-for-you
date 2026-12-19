export default function DeliverySection() {
  const items = [
    {
      title: 'Entrega local',
      text: (
        <>
          Atendemos <strong>Solânea, Bananeiras, Serraria e Guarabira</strong>, com opção de retirada combinada em
          Solânea.
        </>
      ),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
    },
    {
      title: 'Pagamento fácil',
      text: (
        <>
          <strong>5% de desconto no Pix</strong> ou cartão de crédito em até <strong>3x sem juros</strong>, finalizado
          no WhatsApp.
        </>
      ),
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
        </svg>
      ),
    },
    {
      title: 'Cuidado em cada pedido',
      text: 'Cada peça é conferida e embalada com atenção, acompanhada de orientações de lavagem para durar muito mais.',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      ),
    },
  ];

  return (
    <section id="entrega" className="py-16 sm:py-20 bg-[#FCF8F3] border-b border-[#DFD3C3]/70">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {items.map((item) => (
          <div key={item.title} className="bg-white border border-[#DFD3C3]/70 p-7 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 bg-[#FCEEEE] border border-[#F2B8B8]/60 flex items-center justify-center text-[#0B2447] mb-5">
                {item.icon}
              </div>
              <h3 className="font-serif text-xl font-bold text-[#0B2447]">{item.title}</h3>
              <p className="mt-2.5 text-sm text-[#0B2447]/75 leading-relaxed">{item.text}</p>
            </div>
            <div className="mt-6 h-[2px] w-10 bg-[#E5B24C]" />
          </div>
        ))}
      </div>
    </section>
  );
}