/**
 * Recognizable technology emblem SVGs harmonized with Midnight Botanical colors.
 */
export function TechIcon({ id, size = 22 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    'aria-hidden': true,
  };

  switch (id) {
    case 'html':
      return (
        <svg {...common}>
          <path
            d="M3.5 3h17l-1.55 15.6L12 21l-6.95-2.4L3.5 3z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 7.5h9l-.3 2.4H9.9l.25 2.3h5.65l-.5 4.4L12 17.7l-3.3-1.1-.2-2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'css':
      return (
        <svg {...common}>
          <path
            d="M3.5 3h17l-1.55 15.6L12 21l-6.95-2.4L3.5 3z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 7.5h8.8l-.35 2.4H9.8l.2 2.1h5.6l-.5 4.6-3.1 1-3.1-1-.2-1.8"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'js':
      return (
        <svg {...common}>
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="3.5"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10.8 9.8v5.5c0 1.2-.7 2-1.8 2-.8 0-1.4-.4-1.7-1"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M17.2 11c-.4-.7-1.2-1.1-2.1-1.1-1.2 0-2 .6-2 1.5 0 2 4.2 1.3 4.2 3.7 0 1.2-1 2-2.4 2-1.1 0-2-.5-2.5-1.3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'cpp':
      return (
        <svg {...common}>
          <path
            d="M12 2.4 20 7v10l-8 4.6L4 17V7l8-4.6z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M10.8 9.3a3.2 3.2 0 1 0 0 5.4M13.2 12h2.6M14.5 10.7v2.6M16.7 12h2.5M17.95 10.7v2.6"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'react':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.1" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.7"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.45"
          />
        </svg>
      );
    case 'vite':
      return (
        <svg {...common}>
          <path
            d="M12 20.8 4 5.6c-.3-.6.2-1.3.9-1.2L12 5.9l7.1-1.5c.7-.1 1.2.6.9 1.2L12 20.8z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M13.3 7.3 10.2 12.8h3.1l-1.3 4.7"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'gsap':
      return (
        <svg {...common}>
          <circle
            cx="12"
            cy="13"
            r="7.2"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M10 3.5h4M12 3.5v2.3M17.5 6.8l1.2-1.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M12 13l3.2-2.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="12" cy="13" r="1.4" fill="currentColor" />
        </svg>
      );
    case 'three':
      return (
        <svg {...common}>
          <path
            d="M4.2 18.8 12 3.2l7.8 15.6H4.2z"
            fill="currentColor"
            fillOpacity="0.12"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M8.1 11h7.8l-3.9 7.8L8.1 11z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12 3.2v7.8M8.1 11l3.9-3.2L15.9 11"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'python':
      return (
        <svg {...common}>
          <path
            d="M12 3c-3 0-3.5 1.3-3.5 3v2h5.5v1H7.5C5.2 9 4 10.6 4 13s1.2 4 3.5 4H9v-2.2c0-1.7 1.3-3 3-3h4.2c1.4 0 2.5-1.1 2.5-2.5V6c0-1.7-1.4-3-3.2-3H12z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M15 9.5v2.2c0 1.7-1.3 3-3 3H7.8c-1.4 0-2.5 1.1-2.5 2.5V18c0 1.7 1.4 3 3.2 3H12c3 0 3.5-1.3 3.5-3v-2H10v-1h6.5c2.3 0 3.5-1.6 3.5-4s-1.2-4-3.5-4H15z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeOpacity="0.7"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="6" r="1" fill="currentColor" />
          <circle cx="14" cy="18" r="1" fill="currentColor" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg {...common}>
          <path
            d="M12 6.5c-2.6 0-4.2 1.3-4.8 3.9.9-1.3 2-1.8 3.2-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.8-3.9-.9 1.3-2 1.8-3.2 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2zM7.2 12.2c-2.6 0-4.2 1.3-4.8 3.9.9-1.3 2-1.8 3.2-1.5.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.6 0 4.2-1.3 4.8-3.9-.9 1.3-2 1.8-3.2 1.5-.7-.2-1.2-.7-1.8-1.3-.9-.9-2-2-4.3-2z"
            fill="currentColor"
            fillOpacity="0.16"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'fastapi':
      return (
        <svg {...common}>
          <circle
            cx="12"
            cy="12"
            r="9"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M13 5.8 8.3 12.6h3.5L11 18.2l4.7-6.8h-3.5L13 5.8z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'nodejs':
      return (
        <svg {...common}>
          <path
            d="M12 2.8 19.6 7.2v9.6L12 21.2l-7.6-4.4V7.2L12 2.8z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M9.4 14.8V9.2l5.2 5.6V9.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'mongodb':
      return (
        <svg {...common}>
          <path
            d="M12 3.2c2.8 3.2 4.6 6.4 4.6 9.8 0 3.2-1.7 5.7-4.6 7-2.9-1.3-4.6-3.8-4.6-7 0-3.4 1.8-6.6 4.6-9.8z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path d="M12 6.5v14.8" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
        </svg>
      );
    case 'sklearn':
      return (
        <svg {...common}>
          <circle
            cx="9"
            cy="14.5"
            r="4.5"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="15.5"
            cy="9.5"
            r="3.8"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle cx="9" cy="14.5" r="1.3" fill="currentColor" />
          <circle cx="15.5" cy="9.5" r="1.2" fill="currentColor" />
        </svg>
      );
    case 'docker':
      return (
        <svg {...common}>
          <rect x="6.5" y="9" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
          <rect x="10.2" y="9" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
          <rect x="10.2" y="5.8" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
          <rect x="13.9" y="9" width="3" height="2.6" stroke="currentColor" strokeWidth="1.3" />
          <path
            d="M4.2 13h14.5c.6 3.5-1.8 6.2-6.7 6.2-4.7 0-7.8-2.4-7.8-6.2z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'webgl':
      return (
        <svg {...common}>
          <path
            d="M12 2.8 19.6 7.2v9.6L12 21.2l-7.6-4.4V7.2L12 2.8z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M4.4 7.2 12 11.6l7.6-4.4M12 11.6v9.6"
            stroke="currentColor"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'webaudio':
      return (
        <svg {...common}>
          <path
            d="M4 12h2l2-5.5 3.2 11L14.5 7l2.5 5H20"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
  }
}
