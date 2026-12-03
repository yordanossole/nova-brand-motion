import React from "react";

/**
 * Chamfered geometric ribbon shape derived from the NovaTutor "N" monogram.
 * Matches the brand element geometry (rounded inner/outer curve + 45-degree diagonal chamfer).
 */
export const ChamferedRibbon: React.FC<{
  readonly width?: number;
  readonly height?: number;
  readonly fill?: string;
  readonly stroke?: string;
  readonly strokeWidth?: number;
  readonly style?: React.CSSProperties;
}> = ({
  width = 320,
  height = 240,
  fill = "none",
  stroke = "none",
  strokeWidth = 3,
  style,
}) => {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 320 240"
      fill="none"
      style={style}
    >
      <path
        d="M 0 0 L 170 0 L 320 150 L 320 240 L 172 240 C 172 178 124 138 68 138 L 0 138 Z"
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="miter"
      />
    </svg>
  );
};

/**
 * Subtle chamfered frame border derived from the NovaTutor monogram corner geometry.
 */
export const ChamferedFrameBorder: React.FC<{
  readonly width: number;
  readonly height: number;
  readonly strokeColor: string;
  readonly strokeWidth?: number;
  readonly chamfer?: number;
  readonly opacity?: number;
  readonly style?: React.CSSProperties;
}> = ({
  width,
  height,
  strokeColor,
  strokeWidth = 2.5,
  chamfer = 48,
  opacity = 0.85,
  style,
}) => {
  const c = chamfer;
  const w = width;
  const h = height;
  const d = `M ${c} 2 L ${w - 2} 2 L ${w - 2} ${h - c} L ${w - c} ${h - 2} L 2 ${h - 2} L 2 ${c} Z`;

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${w} ${h}`}
      fill="none"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
        ...style,
      }}
    >
      <path d={d} stroke={strokeColor} strokeWidth={strokeWidth} />
    </svg>
  );
};

/**
 * Subtle architectural grid background for parallax depth.
 */
export const ArchitecturalGrid: React.FC<{
  readonly lineColor?: string;
  readonly opacity?: number;
  readonly style?: React.CSSProperties;
}> = ({ lineColor = "rgba(255, 255, 255, 0.06)", opacity = 1, style }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: -120,
        backgroundImage: `linear-gradient(to right, ${lineColor} 1px, transparent 1px), linear-gradient(to bottom, ${lineColor} 1px, transparent 1px)`,
        backgroundSize: "96px 96px",
        opacity,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
};
