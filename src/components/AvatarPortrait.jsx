export function AvatarPortrait({
  size = 52,
  bg = '#e4dcf8',
  shirtColor = '#4f46e5',
  skinTone = '#f1c7a6',
  hairColor = '#2a1d17',
  longHair = false,
  glasses = false,
  rounded = 'circle',
}) {
  const isSquare = rounded === 'square';
  return (
    <svg
      width={isSquare ? '100%' : size}
      height={isSquare ? '100%' : size}
      viewBox="0 0 120 120"
      style={{
        borderRadius: isSquare ? 0 : '999px',
        background: bg,
        display: 'block',
        flexShrink: 0,
      }}
      aria-hidden="true"
    >
      {/* Shoulders & Shirt */}
      <path
        d="M22 120C22 92 38 80 60 80C82 80 98 92 98 120H22Z"
        fill={shirtColor}
      />
      <path d="M51 74H69V88C69 92 65 95 60 95C55 95 51 92 51 88V74Z" fill={skinTone} />

      {/* Back Hair for Long Hair */}
      {longHair && (
        <path
          d="M32 45C32 24 44 16 60 16C76 16 88 24 88 45L92 86C85 90 79 84 79 75V48H41V75C41 84 35 90 28 86L32 45Z"
          fill={hairColor}
        />
      )}

      {/* Face */}
      <ellipse cx="60" cy="49" rx="21" ry="25" fill={skinTone} />

      {/* Ears */}
      <circle cx="39" cy="51" r="4" fill={skinTone} />
      <circle cx="81" cy="51" r="4" fill={skinTone} />

      {/* Front Hair */}
      {longHair ? (
        <path
          d="M38 45C38 25 48 16 60 16C72 16 82 25 82 45C77 33 69 29 60 29C51 29 43 33 38 45Z"
          fill={hairColor}
        />
      ) : (
        <path
          d="M38 46C37 27 46 16 61 16C74 16 83 25 82 45C78 34 71 29 60 30C49 31 43 36 38 46Z"
          fill={hairColor}
        />
      )}

      {/* Eyes */}
      <circle cx="52" cy="49" r="2.2" fill="#222" />
      <circle cx="68" cy="49" r="2.2" fill="#222" />

      {/* Glasses */}
      {glasses && (
        <g stroke="#222" strokeWidth="1.8" fill="none">
          <rect x="44.5" y="44" width="13" height="9.5" rx="3" />
          <rect x="62.5" y="44" width="13" height="9.5" rx="3" />
          <line x1="57.5" y1="48.5" x2="62.5" y2="48.5" />
        </g>
      )}

      {/* Friendly Smile */}
      <path
        d="M53 60C55.5 63.2 64.5 63.2 67 60"
        stroke="#8d5846"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}
