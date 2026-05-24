const icons = {
  api: <path d="M7 8h10M7 16h10M9 5 5 12l4 7m6-14 4 7-4 7" />,
  arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  briefcase: <path d="M9 7V5h6v2m-9 0h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2Zm-2 5h16M10 12v2h4v-2" />,
  cart: <path d="M3 4h2l2.4 10.2a2 2 0 0 0 2 1.6h7.4a2 2 0 0 0 1.9-1.4L21 7H6m4 13h.01M17 20h.01" />,
  check: <path d="m5 12 4 4L19 6" />,
  close: <path d="M6 6 18 18M18 6 6 18" />,
  css: <path d="M5 3h14l-1.5 16L12 21l-5.5-2L5 3Zm4 6h7l-.5 7-3.5 1-3-1-.2-2.5" />,
  debug: <path d="M8 9a4 4 0 1 1 8 0v7a4 4 0 1 1-8 0V9Zm4-7v3m-7 7h14M5 7l3 2m11-2-3 2M5 17l3-2m11 2-3-2" />,
  device: <path d="M7 3h10a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 15h4" />,
  download: <path d="M12 3v12m-5-5 5 5 5-5M5 20h14" />,
  github: <path d="M9 19c-4 1.2-4-2-5-2m10 4v-3.1c0-.9.1-1.3-.4-1.9 2.7-.3 5.4-1.3 5.4-6A4.6 4.6 0 0 0 17.8 7c.1-.3.5-1.5-.1-3-1.1-.3-3.5 1.3-3.5 1.3a12.3 12.3 0 0 0-6.4 0S5.4 3.7 4.3 4c-.6 1.5-.2 2.7-.1 3A4.6 4.6 0 0 0 3 10c0 4.7 2.7 5.7 5.4 6-.5.5-.5 1.1-.4 1.9V21" />,
  html: <path d="M5 3h14l-1.5 16L12 21l-5.5-2L5 3Zm4 6h7m-7 0 .4 6 2.6 1 2.6-1 .2-3H11" />,
  javascript: <path d="M4 4h16v16H4V4Zm8 5v6c0 1.5-.8 2-2 2s-2-.8-2-2m6 1.2c.6.5 1.2.8 1.9.8.8 0 1.4-.4 1.4-1s-.4-.9-1.5-1.3c-1.2-.4-1.8-1.2-1.8-2.2 0-1.2 1-2 2.4-2 .8 0 1.4.2 2 .6" />,
  linkedin: <path d="M7 10v9M7 6.5v.01M11 19v-9m0 4a4 4 0 0 1 8 0v5m-8-9v4M5 10h4v9H5V10Z" />,
  lock: <path d="M7 11V8a5 5 0 0 1 10 0v3m-9 0h8a2 2 0 0 1 2 2v6H6v-6a2 2 0 0 1 2-2Zm4 4v1" />,
  mail: <path d="M4 6h16v12H4V6Zm0 1 8 6 8-6" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  pin: <path d="M12 21s7-6.2 7-12A7 7 0 0 0 5 9c0 5.8 7 12 7 12Zm0-9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  react: <path d="M12 12a1.5 1.5 0 1 0 0 .01M12 12c4.8 0 8.7 1.5 8.7 3.3s-3.9 3.3-8.7 3.3-8.7-1.5-8.7-3.3S7.2 12 12 12Zm0 0c2.4-4.2 5.6-6.9 7.2-6s1 5.5-1.4 9.7-5.6 6.9-7.2 6-1-5.5 1.4-9.7Zm0 0c-2.4-4.2-5.6-6.9-7.2-6s-1 5.5 1.4 9.7 5.6 6.9 7.2 6 1-5.5-1.4-9.7Z" />,
  send: <path d="m21 3-8 18-2.5-8L3 10l18-7Zm-10.5 10L21 3" />,
  weather: <path d="M8 18a4 4 0 1 1 .8-7.9A5 5 0 0 1 18.5 12 3 3 0 0 1 18 18H8ZM12 3v3M4.9 5.9l2.2 2.2M2 13h3m14-7.1-2.1 2.2" />,
  window: <path d="M4 5h16v14H4V5Zm0 4h16M7 7h.01M10 7h.01" />,
};

export default function Icon({ name, className = "" }) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}
