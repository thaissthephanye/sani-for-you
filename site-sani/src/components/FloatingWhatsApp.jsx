export default function FloatingWhatsApp({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Falar no WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#0B2447] text-[#FCF8F3] pl-3.5 pr-4 py-3 rounded-full shadow-lg border border-[#FCF8F3]/15 hover:bg-[#0B2447]/90 transition-all cursor-pointer"
    >
      <svg className="w-5 h-5 text-[#E5B24C] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
      <span className="hidden sm:inline text-xs font-semibold tracking-wide">Dúvidas?</span>
    </button>
  );
}