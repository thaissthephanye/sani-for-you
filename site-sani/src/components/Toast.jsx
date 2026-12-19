export default function Toast({ message }) {
  return (
    <div
      className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-[60] px-4 py-2.5 bg-[#0B2447] text-[#FCF8F3] text-xs font-medium shadow-lg transition-opacity duration-300 pointer-events-none ${
        message ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {message}
    </div>
  );
}