/** SVG path of each icon, drawn on a 24 x 24 grid. */
const ICON_PATHS = {
  arrowDown: 'M6 9l6 6 6-6',
  chart: 'M5 20v-6M10 20V8M15 20v-9M20 20V5',
  document: 'M7 3h7l4 4v14H7zM14 3v4h4M10 14l2 2 4-4',
  location: 'M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11zM12 8a2 2 0 1 0 0 4 2 2 0 0 0 0-4',
  building: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6',
  magnifier: 'M11 5a6 6 0 1 0 0 12 6 6 0 0 0 0-12M20 20l-4.7-4.7',
  book: 'M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z',
  article: 'M5 4h14v16H5zM9 8h6M9 12h6M9 16h4',
  envelope: 'M4 6h16v12H4zM4 7l8 6 8-6',
  star: 'M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3l-5.5 2.9 1-6.2L3 9.6l6.2-.9z',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  menu: 'M4 7h16M4 12h16M4 17h10',
  globe:
    'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M3.5 9h17M3.5 15h17M12 3c2.4 2.5 3.6 5.5 3.6 9s-1.2 6.5-3.6 9c-2.4-2.5-3.6-5.5-3.6-9S9.6 5.5 12 3',
  layers: 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5',
};

/**
 * Line icon that takes the colour of the text around it.
 *
 * @param {string} name           A key of ICON_PATHS
 * @param {number} size           Width and height in pixels
 * @param {number} [strokeWidth]  Line thickness
 * @param {string} [className]
 */
export default function Icon({ name, size, strokeWidth = 2, className }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}
