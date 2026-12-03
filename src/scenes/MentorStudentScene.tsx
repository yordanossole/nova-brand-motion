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
import { ChamferedFrameBorder, ChamferedRibbon } from "../components/ChamferedShapes";

export const MentorStudentScene: React.FC = () => {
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
      {/* Background photograph with warm editorial treatment & subtle push-in */}
      <AbsoluteFill
        style={{
          scale: interpolate(frame, [0, durationInFrames], [1.02, 1.09], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, durationInFrames], ["12px 0px", "-16px -8px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Img
          name="Mentor Guiding Student Photo"
          src={staticFile("photos/10.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "62% 38%",
          }}
        />
        {/* Warm editorial dark-left vignette for high-contrast typography */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(105deg, rgba(11, 16, 32, 0.92) 0%, rgba(11, 16, 32, 0.68) 42%, rgba(11, 16, 32, 0.14) 76%, rgba(11, 16, 32, 0.35) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Bold Diagonal Color Blocks (Nova Blue, Spark Orange, Nova Cyan) */}
      <div
        style={{
          position: "absolute",
          top: -180,
          left: -280,
          width: 780,
          height: 1500,
          backgroundColor: COLORS.novaBlue,
          opacity: 0.9,
          rotate: "-14deg",
          translate: interpolate(frame, [0, 0.7 * fps], ["-320px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: -220,
          left: 260,
          width: 140,
          height: 680,
          backgroundColor: COLORS.sparkOrange,
          rotate: "-14deg",
          translate: interpolate(frame, [0.1 * fps, 0.8 * fps], ["-120px 260px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      />

      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 260,
          height: 520,
          backgroundColor: COLORS.novaCyan,
          opacity: 0.85,
          rotate: "-14deg",
          translate: interpolate(frame, [0.15 * fps, 0.85 * fps], ["180px -180px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      />

      {/* Subtle Chamfered Frame Border with parallax */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 56,
          width: 1808,
          height: 968,
          pointerEvents: "none",
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-12px -6px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <ChamferedFrameBorder
          width={1808}
          height={968}
          strokeColor={COLORS.novaCyan}
          strokeWidth={2.5}
          chamfer={56}
          opacity={interpolate(frame, [0.15 * fps, 0.75 * fps], [0, 0.75], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          })}
        />
      </div>

      {/* Bottom-right chamfered ribbon accent */}
      <div
        style={{
          position: "absolute",
          right: 76,
          bottom: 72,
          opacity: interpolate(frame, [0.3 * fps, 0.9 * fps], [0, 0.95], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
          translate: interpolate(frame, [0.3 * fps, 0.95 * fps], ["80px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      >
        <ChamferedRibbon width={180} height={135} stroke={COLORS.novaMint} strokeWidth={3} />
      </div>

      {/* Editorial Typography Overlay (Left Column) */}
      <div
        style={{
          position: "absolute",
          left: 112,
          top: 0,
          bottom: 0,
          width: 620,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "18px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Pillar Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(11, 16, 32, 0.45)",
            border: "1px solid rgba(255, 255, 255, 0.25)",
            opacity: interpolate(frame, [0.2 * fps, 0.65 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
            translate: interpolate(frame, [0.2 * fps, 0.65 * fps], ["-24px 0px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: 5,
              backgroundColor: COLORS.sparkOrange,
            }}
          />
          <span
            style={{
              fontFamily: FONT_PRIMARY,
              fontWeight: 700,
              fontSize: 15,
              letterSpacing: "0.14em",
              color: COLORS.white,
            }}
          >
            01 · GUIDANCE THAT UNLOCKS POTENTIAL
          </span>
        </div>

        <Interactive.Div
          name="Mentor Scene Headline"
          style={{
            marginTop: 28,
            fontFamily: FONT_PRIMARY,
            fontWeight: 800,
            fontSize: 74,
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: COLORS.white,
            opacity: interpolate(frame, [0.32 * fps, 0.85 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
            translate: interpolate(frame, [0.32 * fps, 0.85 * fps], ["0px 32px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
          }}
        >
          Every Student Deserves A{" "}
          <span style={{ color: COLORS.novaCyan }}>Great Mentor.</span>
        </Interactive.Div>

        <Interactive.Div
          name="Mentor Scene Body"
          style={{
            marginTop: 24,
            fontFamily: FONT_SECONDARY,
            fontWeight: 500,
            fontSize: 24,
            lineHeight: 1.5,
            color: "rgba(255, 255, 255, 0.88)",
            maxWidth: 500,
            opacity: interpolate(frame, [0.5 * fps, 1.05 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
            translate: interpolate(frame, [0.5 * fps, 1.05 * fps], ["0px 24px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
          }}
        >
          Vetted educators who inspire ambition, clarify complex concepts, and build lasting academic confidence.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
