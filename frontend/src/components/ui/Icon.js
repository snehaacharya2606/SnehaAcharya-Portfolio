// Small reusable SVG icon component so we don't depend on external icon fonts.

const ICON_PATHS = {
  arrowDown: "M12 5v14m0 0-6-6m6 6 6-6",
  arrowRight: "M5 12h14m0 0-6-6m6 6-6 6",
  northEast: "M7 17 17 7m0 0H9m8 0v8",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6 6 18",
  code: "m8 9-4 3 4 3m8-6 4 3-4 3m-3-9-2 12",
  external: "M14 5h5v5m0-5-9 9M19 14v5H5V5h5",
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
