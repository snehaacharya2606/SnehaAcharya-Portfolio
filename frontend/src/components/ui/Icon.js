// Small reusable SVG icon component so we don't depend on external icon fonts.

const ICON_PATHS = {
  arrowDown: "M12 5v14m0 0-6-6m6 6 6-6",
  arrowRight: "M5 12h14m0 0-6-6m6 6-6 6",
  northEast: "M7 17 17 7m0 0H9m8 0v8",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  code: "m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12",
  external: "M14 5h5v5m0-5-9 9M19 14v5H5V5h5",
  mail: "M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Zm0 2 8 5 8-5",
  phone: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z",
  pause: "M9 6v12m6-12v12",
  play: "M8 5v14l11-7-11-7Z",
};

function Icon({ name, className = "w-4 h-4" }) {
  const pathData = ICON_PATHS[name];

  if (!pathData) {
    return null;
  }

  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2.2"
      viewBox="0 0 24 24"
    >
      <path d={pathData} />
    </svg>
  );
}

export default Icon;
