interface TechBrandIconProps {
  slug: string;
  size?: number;
}

export default function TechBrandIcon({
  slug,
  size = 32,
}: TechBrandIconProps) {
  switch (slug) {
    case 'java':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M12.2 21.5c-2.8.8 1.7 2.4 5.9 2.2 1.6-.1 3-.4 4-.8-1-.3-1.8-.6-1.8-.6 2.8-.6 4.4-.1 3.3 1.1-1.9 2.1-13.5 1.8-16.1.2-1-.6 1-1.5 3.7-1.9 1.6-.2 2.9-.2 4-.2h-3Z"
            fill="#EA2D2E"
          />
          <path
            d="M10.5 18.7c-1.8.6 1.1 1.7 4.7 1.6 2-.1 3.9-.4 5.3-.8-.8-.2-1.5-.5-1.5-.5 2.4-.5 3.7.1 2.7.9-1.7 1.4-11.5 1.4-13.1.1-.8-.7.5-1.1 1.9-1.3Z"
            fill="#5382A1"
          />
          <path
            d="M22.2 16.4c2.1-.6 3.9.6 3.3 2.5-.5 1.6-2.4 2.6-4.2 2.6.9-.7 1.9-1.6 2.2-2.6.3-1-.4-1.7-1.8-1.5l.5-1Z"
            fill="#5382A1"
          />
          <path
            d="M17.4 4.2c1.9 2.4-1.8 4.4-2.6 6.4-.8 1.9.4 3.5 2 4.8-1.7-1.1-3.8-2.9-3.1-5.2.8-2.5 3.8-3.6 3.7-6Z"
            fill="#EA2D2E"
          />
          <path
            d="M20.6 7.2c1.1 1.7-1 3.1-1.5 4.4-.5 1.2.2 2.3 1.2 3.1-1.2-.8-2.6-1.9-2-3.5.6-1.6 2.4-2.4 2.3-4Z"
            fill="#5382A1"
          />
        </svg>
      );

    case 'spring-boot':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M26.9 9.7 17.5 4.3a3 3 0 0 0-3 0L5.1 9.7a3 3 0 0 0-1.5 2.6v10.4a3 3 0 0 0 1.5 2.6l9.4 5.4a3 3 0 0 0 3 0l9.4-5.4a3 3 0 0 0 1.5-2.6V12.3a3 3 0 0 0-1.5-2.6Z"
            fill="#6DB33F"
            fillOpacity="0.18"
            stroke="#6DB33F"
            strokeWidth="1.9"
          />
          <path
            d="M16 9.5v6.4M12.2 11.9a5.8 5.8 0 1 0 7.6 0"
            stroke="#78C257"
            strokeWidth="2.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.6" fill="#61DAFB" />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.8"
            stroke="#61DAFB"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.8"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.7"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12.2"
            ry="4.8"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <path
            d="M10.4 16.5H17v2.1h-2.1v6.9h-2.4v-6.9h-2.1v-2.1ZM25.2 18.7c-.7-.4-1.5-.6-2.3-.6-.9 0-1.4.3-1.4.8 0 .6.6.8 1.9 1.3 1.8.7 2.8 1.5 2.8 3.1 0 1.9-1.5 3.1-3.8 3.1-1.2 0-2.5-.3-3.3-.8v-2.2c.8.6 2 1 3.1 1 1 0 1.6-.3 1.6-.9 0-.6-.5-.9-1.8-1.4-1.8-.7-2.8-1.5-2.8-3 0-1.8 1.4-3 3.6-3 1.1 0 2 .2 2.7.6l-.3 2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 3.2 26.8 9.4v12.5L16 28.2 5.2 21.9V9.4L16 3.2Z"
            fill="#5FA04E"
            fillOpacity="0.2"
            stroke="#68A063"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 19.6V12.4l7.6 7.2V12.4"
            stroke="#8CC84B"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'postgresql':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M21.8 9.4c-1.8-2.6-4.7-3.4-5.8-3.4-1.1 0-4 .8-5.8 3.4-2 2.9-1.6 7-.3 9.2 1.1 1.8 2.6 2.3 3.6 2.3.5 0 .9-.2.9-.7v-2.8c0-.7.5-1.2 1.2-1.2h.8c.7 0 1.2.5 1.2 1.2v5.4c0 1.6 1.2 2.8 2.7 2.8 1.4 0 2.3-.9 2.3-2.2 0-.6-.4-1-1-1s-.9.4-.9.9c0 .3-.2.6-.5.6s-.5-.3-.5-.9V19c1.2-.5 2.4-1.5 3-3 .8-2.2.7-4.7-.7-6.6Z"
            stroke="#4169E1"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="12" r="1.1" fill="#60A5FA" />
          <circle cx="19" cy="12" r="1.1" fill="#60A5FA" />
          <path
            d="M9.6 10.6c-2-.4-3.3.9-3.1 2.9.2 1.8 1.4 3.2 2.9 3.6M22.4 10.6c2-.4 3.3.9 3.1 2.9-.2 1.8-1.4 3.2-2.9 3.6"
            stroke="#60A5FA"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M16 3.5c3.5 4.2 6.2 8.2 6.2 13.1 0 4.5-2.6 8-6.2 10.1-3.6-2.1-6.2-5.6-6.2-10.1 0-4.9 2.7-8.9 6.2-13.1Z"
            fill="#00ED64"
            fillOpacity="0.22"
            stroke="#10AA50"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
          <path
            d="M16 7.5v21"
            stroke="#00ED64"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <rect x="6.5" y="13.5" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="11" y="13.5" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="15.5" y="13.5" width="3.5" height="3" rx="0.5" fill="#2496ED" />
          <rect x="11" y="9.5" width="3.5" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="15.5" y="9.5" width="3.5" height="3" rx="0.5" fill="#38BDF8" />
          <rect x="15.5" y="5.5" width="3.5" height="3" rx="0.5" fill="#38BDF8" />
          <path
            d="M4.2 18.2h18.2c1.8 0 3.4-.9 4.2-2.2 1 .4 2.1.3 2.8-.3-.3 1.4-1.2 2.4-2.4 2.9-.8 4.4-4.7 7.6-10.3 7.6-6.9 0-12.5-3.4-12.5-8Z"
            fill="#2496ED"
            fillOpacity="0.25"
            stroke="#2496ED"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'aws':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <path
            d="M8.5 17.5h15a4 4 0 0 0 .4-7.9A5.5 5.5 0 0 0 13.4 7a4.6 4.6 0 0 0-8.4 2.6 4 4 0 0 0 3.5 7.9Z"
            fill="#FF9900"
            fillOpacity="0.16"
            stroke="#FF9900"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 22.3c5.2 3.3 13.1 3.3 18.6-.2"
            stroke="#FF9900"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="m23.3 21.1 2.5.4-.5 2.5"
            stroke="#FF9900"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'kubernetes':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
          <circle
            cx="16"
            cy="16"
            r="9.2"
            fill="#326CE5"
            fillOpacity="0.2"
            stroke="#326CE5"
            strokeWidth="1.9"
          />
          <circle cx="16" cy="16" r="3.2" stroke="#60A5FA" strokeWidth="1.7" />
          <path
            d="M16 4.2v8.6M16 19.2v8.6M5.8 10.2l7.4 4.2M18.8 17.6l7.4 4.2M26.2 10.2l-7.4 4.2M13.2 17.6l-7.4 4.2"
            stroke="#60A5FA"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}
