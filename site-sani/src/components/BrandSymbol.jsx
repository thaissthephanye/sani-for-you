export default function BrandSymbol({
  className = 'w-12 h-9',
  mountainColor = '#0B2447',
  gradId = 'sunGrad',
}) {
  return (
    <svg className={className} viewBox="0 0 120 76" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradId} x1="60" y1="18" x2="60" y2="48" gradientUnits="userSpaceOnUse">
          <stop stopColor="#F2CA6B" />
          <stop offset="1" stopColor="#E5B24C" />
        </linearGradient>
      </defs>
      <g stroke="#E5B24C" strokeWidth="2.1" strokeLinecap="round">
        <line x1="60" y1="6" x2="60" y2="16" />
        <line x1="42" y1="11" x2="47" y2="20" />
        <line x1="78" y1="11" x2="73" y2="20" />
        <line x1="27" y1="22" x2="36" y2="28" />
        <line x1="93" y1="22" x2="84" y2="28" />
        <line x1="18" y1="36" x2="29" y2="38" />
        <line x1="102" y1="36" x2="91" y2="38" />
      </g>
      <path d="M39 45C39 33.402 48.402 24 60 24C71.598 24 81 33.402 81 45H39Z" fill={`url(#${gradId})`} />
      <path
        d="M6 55C18 46 28 45 38 49C47 52 53 33 60 33C67 33 72 52 82 48C92 44 102 46 114 55"
        stroke={mountainColor}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M22 64C35 58 46 58 60 63C74 68 85 59 98 63" stroke="#F2B8B8" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}