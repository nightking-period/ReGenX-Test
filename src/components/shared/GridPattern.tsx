/**
 * Shared SVG grid pattern background.
 * Pass a unique `id` prop to avoid SVG pattern ID collisions when multiple
 * instances are rendered on the same page.
 */
export default function GridPattern({ id = 'shared-grid' }: { id?: string }) {
  return (
    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <pattern id={id} width="40" height="40" patternUnits="userSpaceOnUse">
          <path
            d="M 40 0 L 0 0 0 40"
            fill="none"
            stroke="rgb(51, 65, 85)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
