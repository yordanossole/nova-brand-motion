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

export const ClosingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crispEase = Easing.bezier(0.16, 1, 0.3, 1);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.novaBlue,
        overflow: "hidden",
      }}
    >
      {/* Subtle Nova Spectrum depth gradient */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          background:
            "radial-gradient(circle at 25% 20%, rgba(82, 201, 254, 0.25) 0%, rgba(46, 106, 252, 0) 48%), linear-gradient(135deg, rgba(46, 106, 252, 0) 20%, rgba(10, 42, 168, 0.55) 100%)",
        }}
      />

      {/* Subtle architectural grid */}
      <ArchitecturalGrid
        lineColor="rgba(255, 255, 255, 0.07)"
        style={{
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-24px -16px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Chamfered Geometric Corner Accents */}
      <div
        style={{
          position: "absolute",
          top: -40,
          right: -40,
          opacity: interpolate(frame, [0.1 * fps, 0.7 * fps], [0, 0.95], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
          translate: interpolate(frame, [0.1 * fps, 0.8 * fps], ["120px -120px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      >
        <ChamferedRibbon width={360} height={270} fill={COLORS.sparkOrange} />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: -50,
          left: -50,
          opacity: interpolate(frame, [0.15 * fps, 0.75 * fps], [0, 0.4], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
          rotate: "180deg",
          translate: interpolate(frame, [0.15 * fps, 0.85 * fps], ["-120px 120px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      >
        <ChamferedRibbon width={400} height={300} stroke={COLORS.novaCyan} strokeWidth={3} />
      </div>

      {/* Main Camera Settle Container */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: "0 140px",
          scale: interpolate(frame, [0, durationInFrames], [1.035, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.25, 0.1, 0.25, 1),
          }),
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          {/* Confident White Display Typography */}
          <Interactive.Div
            name="Closing Display Headline"
            style={{
              fontFamily: FONT_PRIMARY,
              fontWeight: 800,
              fontSize: 112,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: COLORS.white,
              opacity: interpolate(frame, [0.15 * fps, 0.7 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
              translate: interpolate(frame, [0.15 * fps, 0.7 * fps], ["0px 36px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
            }}
          >
            The Right Mentor.
            <br />
            Every Time.
          </Interactive.Div>

          {/* Divider accent */}
          <div
            style={{
              marginTop: 42,
              width: interpolate(frame, [0.45 * fps, 0.95 * fps], [0, 96], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
              height: 5,
              borderRadius: 3,
              backgroundColor: COLORS.sparkOrange,
            }}
          />

          {/* Official White NovaTutor Lockup */}
          <div
            style={{
              marginTop: 44,
              opacity: interpolate(frame, [0.55 * fps, 1.05 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
              translate: interpolate(frame, [0.55 * fps, 1.05 * fps], ["0px 24px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
            }}
          >
            <Img
              name="NovaTutor White Lockup"
              src={staticFile("logos/full_white.png")}
              style={{
                height: 82,
                width: "auto",
                objectFit: "contain",
              }}
            />
          </div>

          <Interactive.Div
            name="Closing Subline"
            style={{
              marginTop: 26,
              fontFamily: FONT_SECONDARY,
              fontWeight: 600,
              fontSize: 22,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "rgba(255, 255, 255, 0.85)",
              opacity: interpolate(frame, [0.75 * fps, 1.2 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
            }}
          >
            novatutor.com · Academic Guidance Platform
          </Interactive.Div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
