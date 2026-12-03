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

export const ParentProgressScene: React.FC = () => {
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
      {/* Background photo: Parent reviewing progress on mobile/tablet with child studying */}
      <AbsoluteFill
        style={{
          scale: interpolate(frame, [0, durationInFrames], [1.03, 1.1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: interpolate(frame, [0, durationInFrames], ["-16px 0px", "16px -8px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <Img
          name="Parent Reviewing Progress Photo"
          src={staticFile("photos/12.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "42% 30%",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(255deg, rgba(11, 16, 32, 0.92) 0%, rgba(11, 16, 32, 0.7) 44%, rgba(11, 16, 32, 0.15) 78%, rgba(11, 16, 32, 0.3) 100%)",
          }}
        />
      </AbsoluteFill>

      {/* Bold Diagonal Color Blocks on Right Side (Nova Cyan, Nova Mint, Spark Orange) */}
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -260,
          width: 820,
          height: 1520,
          backgroundColor: COLORS.deepNavy,
          opacity: 0.92,
          rotate: "14deg",
          translate: interpolate(frame, [0, 0.7 * fps], ["320px 0px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      />

      <div
        style={{
          position: "absolute",
          top: -160,
          right: 430,
          width: 110,
          height: 760,
          backgroundColor: COLORS.novaCyan,
          opacity: 0.9,
          rotate: "14deg",
          translate: interpolate(frame, [0.1 * fps, 0.8 * fps], ["180px -240px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      />

      <div
        style={{
          position: "absolute",
          bottom: -180,
          left: -100,
          width: 320,
          height: 460,
          backgroundColor: COLORS.novaMint,
          opacity: 0.88,
          rotate: "14deg",
          translate: interpolate(frame, [0.15 * fps, 0.85 * fps], ["-180px 180px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      />

      {/* Secondary Chamfered Inset Photo (Mother & Son reviewing laptop progress) */}
      <div
        style={{
          position: "absolute",
          left: 84,
          bottom: 84,
          width: 440,
          height: 260,
          clipPath: "polygon(28px 0, 100% 0, 100% calc(100% - 28px), calc(100% - 28px) 100%, 0 100%, 0 28px)",
          overflow: "hidden",
          boxShadow: "0 24px 60px rgba(11, 16, 32, 0.55)",
          opacity: interpolate(frame, [0.25 * fps, 0.8 * fps], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
          translate: interpolate(frame, [0.25 * fps, 0.9 * fps], ["-60px 40px", "0px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      >
        <Img
          name="Family Laptop Progress Inset"
          src={staticFile("photos/7.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            scale: interpolate(frame, [0, durationInFrames], [1.0, 1.07], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        />
        <ChamferedFrameBorder
          width={440}
          height={260}
          strokeColor={COLORS.sparkOrange}
          strokeWidth={3}
          chamfer={28}
        />
      </div>

      {/* Subtle Outer Chamfered Frame Border */}
      <div
        style={{
          position: "absolute",
          left: 56,
          top: 56,
          width: 1808,
          height: 968,
          pointerEvents: "none",
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "12px -6px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <ChamferedFrameBorder
          width={1808}
          height={968}
          strokeColor={COLORS.novaMint}
          strokeWidth={2.5}
          chamfer={56}
          opacity={interpolate(frame, [0.15 * fps, 0.75 * fps], [0, 0.75], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          })}
        />
      </div>

      {/* Top-left chamfered ribbon accent */}
      <div
        style={{
          position: "absolute",
          left: 84,
          top: 80,
          opacity: interpolate(frame, [0.25 * fps, 0.85 * fps], [0, 0.9], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: crispEase,
          }),
        }}
      >
        <ChamferedRibbon width={160} height={120} fill={COLORS.sparkOrange} />
      </div>

      {/* Editorial Copy (Right Column) */}
      <div
        style={{
          position: "absolute",
          right: 112,
          top: 0,
          bottom: 0,
          width: 620,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-18px 0px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            alignSelf: "flex-start",
            gap: 10,
            padding: "10px 20px",
            borderRadius: 999,
            backgroundColor: "rgba(46, 106, 252, 0.25)",
            border: "1px solid rgba(108, 221, 170, 0.45)",
            opacity: interpolate(frame, [0.2 * fps, 0.65 * fps], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: crispEase,
            }),
            translate: interpolate(frame, [0.2 * fps, 0.65 * fps], ["24px 0px", "0px 0px"], {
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
              backgroundColor: COLORS.novaMint,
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
            02 · REAL-TIME FAMILY VISIBILITY
          </span>
        </div>

        <Interactive.Div
          name="Parent Scene Headline"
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
          <span style={{ color: COLORS.sparkOrange }}>Confidence</span> for Every Parent.
        </Interactive.Div>

        <Interactive.Div
          name="Parent Scene Body"
          style={{
            marginTop: 24,
            fontFamily: FONT_SECONDARY,
            fontWeight: 500,
            fontSize: 24,
            lineHeight: 1.5,
            color: "rgba(255, 255, 255, 0.88)",
            maxWidth: 520,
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
          Track milestone reviews, session notes, and measurable growth at a glance — from any device.
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
