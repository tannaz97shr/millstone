import { previewTokens as t } from "./previewTokens";

/**
 * A millstone seen from above: the stone, its dressing (straight furrows in
 * harps, each tangent to the eye) and the eye in the middle.
 */
export function MillstoneMark({ size, detailed = true }: { size: number; detailed?: boolean }) {
  const harps = Array.from({ length: 8 }, (_, i) => i * 45);
  // Furrows in one harp, before rotation. Each runs from near the eye to the rim.
  const furrows = detailed
    ? ["M88 72 L52 18", "M101 70 L76 10", "M114 72 L100 8"]
    : ["M92 72 L58 16"];
  return (
    <svg width={size} height={size} viewBox="0 0 200 200">
      <circle cx="100" cy="100" r="95" fill={t.crustSoft} stroke={t.crust} strokeWidth="7" />
      {harps.map((deg) =>
        furrows.map((d) => (
          <path
            key={`${deg}-${d}`}
            d={d}
            stroke={t.crust}
            strokeWidth={detailed ? 4 : 7}
            strokeLinecap="round"
            opacity={detailed ? 0.85 : 1}
            transform={`rotate(${deg} 100 100)`}
          />
        )),
      )}
      <circle cx="100" cy="100" r="26" fill={t.flour} stroke={t.crust} strokeWidth="7" />
      <circle cx="100" cy="100" r="9" fill={t.crust} />
    </svg>
  );
}
