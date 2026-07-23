/**
 * Set de íconos de línea, dibujados a mano en SVG (sin librerías externas,
 * para no sumar dependencias innecesarias). Estilo consistente: trazo fino,
 * puntas redondeadas, 24x24.
 */
export type IconName =
  | "performance"
  | "import"
  | "advisory"
  | "support"
  | "coverage"
  | "check"
  | "arrow"
  | "quote";

const paths: Record<IconName, JSX.Element> = {
  performance: (
    <>
      <path d="M12 21a9 9 0 1 0-9-9" />
      <path d="M12 12L16 7" />
      <path d="M3.6 15H3" />
      <path d="M6 6.3L5.6 5.9" />
      <path d="M21 12h-.6" />
    </>
  ),
  import: (
    <>
      <path d="M12 3v11" />
      <path d="M8 10l4 4 4-4" />
      <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </>
  ),
  advisory: (
    <>
      <path d="M4 12a8 8 0 1 1 16 0" />
      <path d="M4 12v4a2 2 0 0 0 2 2h1v-6H5a1 1 0 0 0-1 1z" />
      <path d="M20 12v4a2 2 0 0 1-2 2h-1v-6h1a1 1 0 0 1 2 1z" />
      <path d="M14 20h-2a2 2 0 0 1-2-2" />
    </>
  ),
  support: (
    <>
      <path d="M8 12h.01" />
      <path d="M12 12h.01" />
      <path d="M16 12h.01" />
      <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
    </>
  ),
  coverage: (
    <>
      <path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z" />
      <circle cx="12" cy="9.5" r="2.4" />
    </>
  ),
  check: <path d="M3.5 8.5L6.7 11.7L12.5 4.5" />,
  arrow: <path d="M3 8H13M13 8L9 4M13 8L9 12" />,
  quote: (
    <path d="M7 8c-2 0-3.2 1.4-3.2 3.4C3.8 13.4 5 15 7 15c-.2 2-1.6 3.4-3.6 3.8M17 8c-2 0-3.2 1.4-3.2 3.4 0 2 1.2 3.6 3.2 3.6-.2 2-1.6 3.4-3.6 3.8" />
  ),
};

export default function Icon({
  name,
  className = "h-6 w-6",
  strokeWidth = 1.6,
}: {
  name: IconName;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
