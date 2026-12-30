export function StoreBadges({ variant = 'outline', onSelectStore }) {
  const isDark = variant === 'dark';
  const badgeClass = `store-badge ${isDark ? 'store-badge--dark' : 'store-badge--outline'}`;

  const handleClick = (store) => {
    if (onSelectStore) {
      onSelectStore(store);
    }
  };

  return (
    <div className="store-badges">
      <button
        type="button"
        className={badgeClass}
        onClick={() => handleClick('Google Play')}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M3.6 2.3C3.2 2.7 3 3.3 3 4.1V19.9C3 20.7 3.2 21.3 3.6 21.7L3.8 21.9L12.8 12.9V12.7V12.5L3.8 3.5L3.6 2.3Z"
            fill={isDark ? '#32BBFF' : 'currentColor'}
          />
          <path
            d="M15.8 15.9L12.8 12.9V12.7V12.5L15.8 9.5L15.9 9.6L19.5 11.6C20.5 12.2 20.5 13.2 19.5 13.8L15.9 15.8L15.8 15.9Z"
            fill={isDark ? '#FFCE00' : 'currentColor'}
            opacity={isDark ? 1 : 0.9}
          />
          <path
            d="M15.9 15.8L12.8 12.7L3.6 21.9C4 22.3 4.7 22.3 5.5 21.9L15.9 15.8Z"
            fill={isDark ? '#F04E4E' : 'currentColor'}
            opacity={isDark ? 1 : 0.85}
          />
          <path
            d="M15.9 9.6L5.5 3.5C4.7 3.1 4 3.1 3.6 3.5L12.8 12.7L15.9 9.6Z"
            fill={isDark ? '#3BCC71' : 'currentColor'}
            opacity={isDark ? 1 : 0.95}
          />
        </svg>
        <span className="store-badge__text">
          <span className="store-badge__eyebrow">
            {isDark ? 'GET IT ON' : 'ANDROID APP ON'}
          </span>
          <span className="store-badge__label">Google Play</span>
        </span>
      </button>

      <button
        type="button"
        className={badgeClass}
        onClick={() => handleClick('App Store')}
      >
        <svg width="22" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          {isDark ? (
            <path d="M18.71 19.5C17.88 20.74 17 21.95 15.66 21.97C14.32 22 13.89 21.18 12.37 21.18C10.84 21.18 10.37 21.95 9.1 22C7.79 22.05 6.8 20.68 5.96 19.47C4.25 17 2.94 12.45 4.7 9.39C5.57 7.87 7.13 6.91 8.82 6.88C10.1 6.86 11.32 7.75 12.1 7.75C12.89 7.75 14.37 6.68 15.92 6.84C16.57 6.87 18.39 7.1 19.56 8.82C19.47 8.88 17.39 10.1 17.41 12.63C17.44 15.65 20.06 16.66 20.09 16.67C20.06 16.74 19.67 18.11 18.71 19.5ZM13 3.5C13.73 2.67 14.94 2.04 15.94 2C16.07 3.17 15.6 4.35 14.9 5.19C14.21 6.04 13.07 6.7 11.95 6.61C11.8 5.46 12.36 4.26 13 3.5Z" />
          ) : (
            <path d="M16.5 2H7.5C6.12 2 5 3.12 5 4.5V19.5C5 20.88 6.12 22 7.5 22H16.5C17.88 22 19 20.88 19 19.5V4.5C19 3.12 17.88 2 16.5 2ZM12 20.5C11.31 20.5 10.75 19.94 10.75 19.25C10.75 18.56 11.31 18 12 18C12.69 18 13.25 18.56 13.25 19.25C13.25 19.94 12.69 20.5 12 20.5ZM17 16.5H7V5H17V16.5Z" />
          )}
        </svg>
        <span className="store-badge__text">
          <span className="store-badge__eyebrow">
            {isDark ? 'Download on the' : 'Available on the'}
          </span>
          <span className="store-badge__label">App Store</span>
        </span>
      </button>
    </div>
  );
}
