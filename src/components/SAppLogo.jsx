export function SAppLogo({ variant = 'light', size = 40 }) {
  const gradId = variant === 'light' ? 'sapp-logo-light' : 'sapp-logo-grad';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="sApp logo"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          {variant === 'light' ? (
            <>
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F3F0FF" />
            </>
          ) : (
            <>
              <stop offset="0%" stopColor="#4528DC" />
              <stop offset="100%" stopColor="#7C4FE0" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Tilted notched badge matching sApp brand mark */}
      <path
        d="M14 14.5C14 11.46 16.46 9 19.5 9H34L30 17H21V41L14 45V14.5Z"
        fill={`url(#${gradId})`}
      />
      <path
        d="M50 49.5C50 52.54 47.54 55 44.5 55H30L34 47H43V23L50 19V49.5Z"
        fill={`url(#${gradId})`}
      />
      {/* Stylized bold S */}
      <path
        d="M40.8 22.8C38.6 20.8 35.4 19.8 31.8 19.8C25.2 19.8 20.8 23.3 20.8 28.4C20.8 33.4 25.1 35.3 30.8 36.7C34.9 37.7 36.8 38.6 36.8 40.6C36.8 42.7 34.6 44 31.4 44C27.9 44 25 42.7 23.1 40.6L19.4 45.2C22.2 48.1 26.5 49.6 31.5 49.6C38.8 49.6 43.6 45.8 43.6 40.2C43.6 35.1 39.6 33.1 33.5 31.6C29.4 30.6 27.6 29.9 27.6 28C27.6 26.1 29.4 25 32.1 25C34.9 25 37.2 26 38.9 27.6L40.8 22.8Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}
