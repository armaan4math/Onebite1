import { useId, useMemo, type CSSProperties } from "react";

/**
 * One Bite badge logo — rebuilt as SVG from the supplied artwork:
 * scalloped white outline, gold inner ring, curved "SATIATE YOUR CRAVE" / "FOR HUNGER",
 * gold "ONE" with a pizza "O", white "BITE" with a burger for the "i" dot.
 */

const GOLD = "#f6b50e";

function scallop(cx: number, cy: number, R: number, amp: number, n: number, steps = 360) {
  let d = "";
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const r = R + amp * Math.cos(n * t);
    const x = cx + r * Math.cos(t);
    const y = cy + r * Math.sin(t);
    d += (i === 0 ? "M" : "L") + x.toFixed(2) + " " + y.toFixed(2);
  }
  return d + "Z";
}

const OUTLINE = scallop(200, 200, 181, 4.2, 34);

interface Props {
  size?: number | string;
  animated?: boolean;
  className?: string;
  style?: CSSProperties;
  title?: string;
}

export default function Logo({ size = 120, animated = false, className, style, title = "One Bite — Satiate your crave for hunger" }: Props) {
  const uid = useId().replace(/:/g, "");
  const clip = `lgclip${uid}`;
  const grad = `lggrad${uid}`;
  const arcTop = `arcT${uid}`;
  const arcBot = `arcB${uid}`;

  const letters = useMemo(
    () => [
      { k: "N", x: 100, c: GOLD },
      { k: "E", x: 157, c: GOLD },
      { k: "B", x: 213, c: "#fff" },
      { k: "I", x: 266, c: "#fff" },
      { k: "T", x: 288, c: "#fff" },
      { k: "E", x: 337, c: "#fff" },
    ],
    [],
  );

  const shape = (k: string, fill: string) => {
    switch (k) {
      case "N":
        return (
          <g fill={fill}>
            <rect x="0" y="0" width="15" height="70" />
            <rect x="35" y="0" width="15" height="70" />
            <polygon points="0,0 16,0 50,70 34,70" />
          </g>
        );
      case "E":
        return (
          <g fill={fill}>
            <rect x="0" y="0" width="15" height="70" />
            <rect x="0" y="0" width="40" height="14" />
            <rect x="0" y="28" width="33" height="14" />
            <rect x="0" y="56" width="40" height="14" />
          </g>
        );
      case "B":
        return (
          <path
            fill={fill}
            fillRule="evenodd"
            d="M0 0H28C40 0 46 8 46 18C46 26 42 31 36 34C43 37 46 44 46 52C46 63 39 70 27 70H0Z M15 12H26C31 12 32 15 32 19C32 23 30 26 26 26H15Z M15 38H28C34 38 36 42 36 48C36 54 33 58 27 58H15Z"
          />
        );
      case "I":
        return (
          <g>
            <rect x="0" y="22" width="15" height="48" fill={fill} />
            {/* burger replaces the dot */}
            <g>
              <path d="M-10 6C-10 -10 26 -10 26 6Z" fill="#e9a43a" />
              <g fill="#fff6d6">
                <ellipse cx="0" cy="-1" rx="1.5" ry="0.8" />
                <ellipse cx="7.5" cy="-4" rx="1.5" ry="0.8" />
                <ellipse cx="15" cy="-1" rx="1.5" ry="0.8" />
                <ellipse cx="20.5" cy="2" rx="1.4" ry="0.8" />
                <ellipse cx="-4" cy="3" rx="1.3" ry="0.7" />
              </g>
              <path d="M-11 6q4.75 5 9.5 0t9.5 0t9.5 0t9.5 0V9H-11Z" fill="#4cb02b" />
              <rect x="-9" y="9" width="34" height="3.6" rx="1.6" fill="#e5382a" />
              <rect x="-9" y="12.6" width="34" height="5" rx="2.5" fill="#e9a43a" />
            </g>
          </g>
        );
      case "T":
        return (
          <g fill={fill}>
            <rect x="0" y="0" width="42" height="14" />
            <rect x="13.5" y="0" width="15" height="70" />
          </g>
        );
      default:
        return null;
    }
  };

  const pop = (i: number) => (animated ? { className: "lg-pop", style: { ["--i" as string]: i } as CSSProperties } : {});

  return (
    <svg
      viewBox="0 0 400 400"
      width={size}
      height={size}
      role="img"
      aria-label={title}
      className={className}
      style={style}
    >
      <title>{title}</title>
      <defs>
        <clipPath id={clip}>
          <circle cx="200" cy="200" r="180" />
        </clipPath>
        <linearGradient id={grad} x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <path id={arcTop} d="M66 200A134 134 0 0 1 334 200" />
        <path id={arcBot} d="M48 200A152 152 0 0 0 352 200" />
      </defs>

      {/* scalloped outline */}
      <path d={OUTLINE} fill="#000" stroke="#fff" strokeWidth="3" strokeLinejoin="round" className={animated ? "lg-ring" : undefined} />
      <circle cx="200" cy="200" r="160" fill="none" stroke={GOLD} strokeWidth="1.6" opacity="0.85" />

      {/* curved copy */}
      <g className={animated ? "lg-text" : undefined} fontFamily="Oswald, Impact, 'Arial Narrow', sans-serif" fontWeight="600" fill="#fff">
        <text fontSize="25" letterSpacing="2.4" textAnchor="middle">
          <textPath href={`#${arcTop}`} startOffset="50%">SATIATE YOUR CRAVE</textPath>
        </text>
        <text fontSize="25" letterSpacing="3.2" textAnchor="middle">
          <textPath href={`#${arcBot}`} startOffset="50%">FOR HUNGER</textPath>
        </text>
      </g>

      {/* wordmark band masks the ring behind the letters */}
      <rect x="26" y="150" width="348" height="102" rx="6" fill="#000" />

      {/* pizza "O" */}
      <g transform="translate(23 166)">
        <g {...pop(0)}>
          <circle cx="35" cy="35" r="28" fill="none" stroke={GOLD} strokeWidth="14" />
          <circle cx="35" cy="35" r="21" fill="#171717" />
          <g stroke={GOLD} strokeWidth="1.3" strokeLinecap="round">
            {[0, 45, 90, 135].map((a) => (
              <line key={a} x1="35" y1="15" x2="35" y2="55" transform={`rotate(${a} 35 35)`} />
            ))}
          </g>
          <g fill="#e5382a">
            <circle cx="35" cy="24" r="3.4" />
            <circle cx="46" cy="33" r="3" />
            <circle cx="40" cy="46" r="3.2" />
            <circle cx="26" cy="43" r="3" />
            <circle cx="25" cy="29" r="2.8" />
          </g>
          <circle cx="35" cy="35" r="2.2" fill={GOLD} />
        </g>
      </g>

      {letters.map((l, i) => (
        <g key={i} transform={`translate(${l.x} 166)`}>
          <g {...pop(i + 1)}>{shape(l.k, l.c)}</g>
        </g>
      ))}

      {animated && (
        <g clipPath={`url(#${clip})`} style={{ pointerEvents: "none" }}>
          <rect x="0" y="0" width="90" height="400" fill={`url(#${grad})`} className="lg-shine" />
        </g>
      )}
    </svg>
  );
}
