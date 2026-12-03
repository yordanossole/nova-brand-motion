import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { COLORS, FONT_PRIMARY, FONT_SECONDARY } from "../brand";
import { ArchitecturalGrid, ChamferedRibbon } from "../components/ChamferedShapes";

export const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crispEase = Easing.bezier(0.16, 1, 0.3, 1);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.n900,
        overflow: "hidden",
      }}
    >
      {/* Nova Spectrum atmospheric gradient canvas */}
      <div
        style={{
          position: "absolute",
          inset: -160,
          background:
            "radial-gradient(circle at 65% 35%, rgba(46, 106, 252, 0.42) 0%, rgba(70, 75, 239, 0.25) 38%, rgba(10, 42, 168, 0.15) 68%, rgba(11, 16, 32, 0) 100%)",
          scale: interpolate(frame, [0, durationInFrames], [1, 1.08], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-28px -16px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Diagonal Nova Spectrum accent band */}
      <div
        style={{
          position: "absolute",
          top: -220,
          right: -180,
          width: 980,
          height: 1520,
          background: "linear-gradient(135deg, #2E6AFC 0%, #464BEF 50%, #0A2AA8 100%)",
          opacity: interpolate(frame, [0, 0.6 * fps], [0, 0.24], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
          rotate: "-18deg",
          translate: interpolate(frame, [0, durationInFrames], ["80px 0px", "0px -40px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Parallax architectural grid */}
      <ArchitecturalGrid
        lineColor="rgba(82, 201, 254, 0.07)"
        style={{
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-40px -24px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Subtle ambient chamfered ribbon silhouettes in background */}
      <div
        style={{
          position: "absolute",
          top: 90,
          left: -90,
          opacity: interpolate(frame, [0.15 * fps, 1.1 * fps], [0, 0.16], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
          translate: interpolate(frame, [0, durationInFrames], ["-40px 20px", "10px -10px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <ChamferedRibbon width={520} height={390} stroke={COLORS.novaCyan} strokeWidth={2} />
      </div>

      {/* Main camera push-in container */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          scale: interpolate(frame, [0, durationInFrames], [0.97, 1.035], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
        }}
      >
        {/* Center lockup stage */}
        <div
          style={{
            position: "relative",
            width: 1120,
            height: 360,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Geometric N Monogram Assembly Stage */}
          <div
            style={{
              position: "relative",
              width: 220,
              height: 200,
              flexShrink: 0,
              translate: interpolate(frame, [0.85 * fps, 1.55 * fps], ["230px 0px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
            }}
          >
            {/* Ribbon Piece 1 (Top-Left Blue) */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                opacity: interpolate(
                  frame,
                  [0.05 * fps, 0.35 * fps, 0.9 * fps, 1.15 * fps],
                  [0, 1, 1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                translate: interpolate(frame, [0.05 * fps, 0.85 * fps], ["-220px -160px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              <ChamferedRibbon width={140} height={105} fill={COLORS.novaBlue} />
            </div>

            {/* Ribbon Piece 2 (Bottom-Right Electric Indigo, rotated 180deg) */}
            <div
              style={{
                position: "absolute",
                right: 0,
                bottom: 0,
                opacity: interpolate(
                  frame,
                  [0.12 * fps, 0.42 * fps, 0.9 * fps, 1.15 * fps],
                  [0, 1, 1, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                translate: interpolate(frame, [0.12 * fps, 0.85 * fps], ["220px 160px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                rotate: "180deg",
              }}
            >
              <ChamferedRibbon width={140} height={105} fill={COLORS.electricIndigo} />
            </div>

            {/* Ribbon Piece 3 (Top-Right Nova Cyan accent) */}
            <div
              style={{
                position: "absolute",
                right: 6,
                top: 6,
                opacity: interpolate(
                  frame,
                  [0.18 * fps, 0.46 * fps, 0.88 * fps, 1.12 * fps],
                  [0, 0.9, 0.9, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                translate: interpolate(frame, [0.18 * fps, 0.85 * fps], ["180px -180px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                rotate: "90deg",
              }}
            >
              <ChamferedRibbon width={96} height={72} stroke={COLORS.novaCyan} strokeWidth={3} />
            </div>

            {/* Ribbon Piece 4 (Bottom-Left Spark Orange accent) */}
            <div
              style={{
                position: "absolute",
                left: 6,
                bottom: 6,
                opacity: interpolate(
                  frame,
                  [0.22 * fps, 0.5 * fps, 0.88 * fps, 1.12 * fps],
                  [0, 0.9, 0.9, 0],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                ),
                translate: interpolate(frame, [0.22 * fps, 0.85 * fps], ["-180px 180px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                rotate: "-90deg",
              }}
            >
              <ChamferedRibbon width={96} height={72} stroke={COLORS.sparkOrange} strokeWidth={3} />
            </div>

            {/* Locked Official NovaTutor "N" Mark in Nova Blue (#2E6AFC) */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: interpolate(frame, [0.78 * fps, 1.05 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                scale: interpolate(frame, [0.78 * fps, 1.08 * fps], [0.88, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              <Img
                name="NovaTutor N Mark"
                src={staticFile("logos/main_blue_mark.png")}
                style={{
                  width: 186,
                  height: 168,
                  objectFit: "contain",
                }}
              />
            </div>
          </div>

          {/* Wordmark & Tagline Reveal */}
          <div
            style={{
              marginLeft: 42,
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <Interactive.Div
              name="NovaTutor Wordmark"
              style={{
                fontFamily: FONT_PRIMARY,
                fontWeight: 800,
                fontSize: 124,
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                color: COLORS.white,
                opacity: interpolate(frame, [1.05 * fps, 1.45 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                translate: interpolate(frame, [1.05 * fps, 1.65 * fps], ["-48px 0px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              NovaTutor
            </Interactive.Div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                marginTop: 18,
                opacity: interpolate(frame, [1.45 * fps, 1.95 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                translate: interpolate(frame, [1.45 * fps, 1.95 * fps], ["0px 18px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: COLORS.sparkOrange,
                }}
              />
              <Interactive.Div
                name="Opening Tagline"
                style={{
                  fontFamily: FONT_SECONDARY,
                  fontWeight: 600,
                  fontSize: 22,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: COLORS.novaCyan,
                }}
              >
                The Right Mentor Every Time
              </Interactive.Div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
