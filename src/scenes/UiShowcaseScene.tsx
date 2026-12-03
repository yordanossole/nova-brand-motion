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

const ProgressBarRow: React.FC<{
  readonly subject: string;
  readonly percent: number;
  readonly color: string;
  readonly delayFrames: number;
}> = ({ subject, percent, color, delayFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const crispEase = Easing.bezier(0.16, 1, 0.3, 1);

  const fillWidth = interpolate(
    frame,
    [delayFrames, delayFrames + 1.1 * fps],
    [0, percent],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: crispEase,
    },
  );

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: FONT_PRIMARY,
            fontWeight: 700,
            fontSize: 20,
            color: COLORS.n700,
          }}
        >
          {subject}
        </span>
        <span
          style={{
            fontFamily: FONT_PRIMARY,
            fontWeight: 800,
            fontSize: 20,
            color,
          }}
        >
          {Math.round(fillWidth)}%
        </span>
      </div>
      <div
        style={{
          width: "100%",
          height: 14,
          borderRadius: 999,
          backgroundColor: COLORS.n200,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${fillWidth}%`,
            height: "100%",
            borderRadius: 999,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  );
};

export const UiShowcaseScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const crispEase = Easing.bezier(0.16, 1, 0.3, 1);

  const matchScore = interpolate(frame, [0.55 * fps, 1.55 * fps], [0, 94], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: crispEase,
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.n100,
        overflow: "hidden",
      }}
    >
      {/* Light architectural grid on N100 surface */}
      <ArchitecturalGrid
        lineColor="rgba(46, 106, 252, 0.055)"
        style={{
          translate: interpolate(frame, [0, durationInFrames], ["0px 0px", "-32px -20px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      />

      {/* Ambient geometric ribbon accents in background */}
      <div
        style={{
          position: "absolute",
          top: -60,
          right: -40,
          opacity: 0.14,
          translate: interpolate(frame, [0, durationInFrames], ["30px -20px", "-10px 10px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <ChamferedRibbon width={440} height={330} fill={COLORS.novaBlue} />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: -80,
          left: -50,
          opacity: 0.16,
          rotate: "180deg",
          translate: interpolate(frame, [0, durationInFrames], ["-20px 20px", "20px -10px"], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <ChamferedRibbon width={380} height={285} fill={COLORS.novaMint} />
      </div>

      {/* Main camera push-in container */}
      <AbsoluteFill
        style={{
          padding: "76px 104px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          scale: interpolate(frame, [0, durationInFrames], [0.985, 1.025], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        {/* Top Editorial Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 18px",
                borderRadius: 999,
                backgroundColor: COLORS.n200,
                opacity: interpolate(frame, [0.1 * fps, 0.55 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: COLORS.novaBlue,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_PRIMARY,
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: "0.14em",
                  color: COLORS.novaBlue,
                }}
              >
                03 · INTELLIGENT MATCHING & PROGRESS
              </span>
            </div>

            <Interactive.Div
              name="UI Showcase Title"
              style={{
                marginTop: 18,
                fontFamily: FONT_PRIMARY,
                fontWeight: 800,
                fontSize: 58,
                lineHeight: 1.08,
                letterSpacing: "-0.03em",
                color: COLORS.n900,
                opacity: interpolate(frame, [0.18 * fps, 0.68 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                translate: interpolate(frame, [0.18 * fps, 0.68 * fps], ["0px 24px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              Measured Outcomes.{" "}
              <span style={{ color: COLORS.novaBlue }}>Built Around You.</span>
            </Interactive.Div>
          </div>

          {/* Filter / Status Pills */}
          <div
            style={{
              display: "flex",
              gap: 12,
              opacity: interpolate(frame, [0.35 * fps, 0.85 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
              translate: interpolate(frame, [0.35 * fps, 0.85 * fps], ["24px 0px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
            }}
          >
            {[
              { label: "MATH", bg: "#E0EAFF", fg: COLORS.novaBlue },
              { label: "SAT PREP", bg: "#FCEADF", fg: COLORS.sparkOrange },
              { label: "AVAILABLE", bg: "#DFF7EC", fg: "#137A4D" },
              { label: "ONLINE", bg: "#DFF4FF", fg: "#0E7490" },
            ].map((pill) => (
              <div
                key={pill.label}
                style={{
                  padding: "10px 18px",
                  borderRadius: 999,
                  backgroundColor: pill.bg,
                  fontFamily: FONT_PRIMARY,
                  fontWeight: 700,
                  fontSize: 14,
                  letterSpacing: "0.08em",
                  color: pill.fg,
                }}
              >
                {pill.label}
              </div>
            ))}
          </div>
        </div>

        {/* 2-Column Dynamic UI Cards Grid */}
        <div
          style={{
            display: "flex",
            gap: 36,
            alignItems: "stretch",
            marginTop: 32,
            flex: 1,
          }}
        >
          {/* Left Column: Mentor Match Card */}
          <div
            style={{
              flex: 1.05,
              backgroundColor: COLORS.white,
              borderRadius: 28,
              border: `1.5px solid ${COLORS.n300}`,
              padding: 40,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 24px 64px rgba(11, 16, 32, 0.07)",
              opacity: interpolate(frame, [0.25 * fps, 0.78 * fps], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
              translate: interpolate(frame, [0.25 * fps, 0.78 * fps], ["0px 44px", "0px 0px"], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: crispEase,
              }),
            }}
          >
            <div>
              {/* Mentor Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
                  <div
                    style={{
                      width: 96,
                      height: 96,
                      borderRadius: 24,
                      backgroundColor: COLORS.n200,
                      overflow: "hidden",
                      border: `2px solid ${COLORS.novaBlue}`,
                      flexShrink: 0,
                    }}
                  >
                    <Img
                      name="Mentor Avatar"
                      src={staticFile("photos/2.png")}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: "50% 8%",
                        scale: 1.7,
                        translate: "0px 20px",
                      }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: FONT_PRIMARY,
                        fontWeight: 800,
                        fontSize: 32,
                        color: COLORS.n900,
                      }}
                    >
                      Bereket Tesfaye
                    </div>
                    <div
                      style={{
                        marginTop: 6,
                        fontFamily: FONT_SECONDARY,
                        fontWeight: 500,
                        fontSize: 20,
                        color: "#52607A",
                      }}
                    >
                      Advanced Mathematics · 14 yrs
                    </div>
                  </div>
                </div>

                {/* Mint Rating Badge */}
                <div
                  style={{
                    padding: "10px 18px",
                    borderRadius: 999,
                    backgroundColor: "#DFF7EC",
                    fontFamily: FONT_PRIMARY,
                    fontWeight: 800,
                    fontSize: 20,
                    color: "#0E6B43",
                  }}
                >
                  ★ 4.98
                </div>
              </div>

              {/* Subject Tags */}
              <div style={{ display: "flex", gap: 12, marginTop: 28 }}>
                {["Calculus", "SAT", "AP Stats"].map((tag) => (
                  <div
                    key={tag}
                    style={{
                      padding: "10px 20px",
                      borderRadius: 12,
                      backgroundColor: COLORS.n200,
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 600,
                      fontSize: 17,
                      color: COLORS.n700,
                    }}
                  >
                    {tag}
                  </div>
                ))}
              </div>

              {/* Match Score Bar */}
              <div
                style={{
                  marginTop: 34,
                  padding: 24,
                  borderRadius: 20,
                  backgroundColor: COLORS.n100,
                  border: `1px solid ${COLORS.n300}`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 700,
                      fontSize: 18,
                      color: COLORS.n700,
                    }}
                  >
                    Intelligent Match Score
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 800,
                      fontSize: 34,
                      color: COLORS.novaBlue,
                    }}
                  >
                    {Math.round(matchScore)}%
                  </span>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 16,
                    borderRadius: 999,
                    backgroundColor: COLORS.n300,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${matchScore}%`,
                      height: "100%",
                      borderRadius: 999,
                      background: "linear-gradient(90deg, #2E6AFC 0%, #52C9FE 100%)",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Primary CTA Button */}
            <div
              style={{
                marginTop: 28,
                padding: "20px 32px",
                borderRadius: 999,
                backgroundColor: COLORS.novaBlue,
                textAlign: "center",
                fontFamily: FONT_PRIMARY,
                fontWeight: 700,
                fontSize: 22,
                color: COLORS.white,
              }}
            >
              Book a Free Trial →
            </div>
          </div>

          {/* Right Column: Session Card + Academic Progress Card */}
          <div
            style={{
              flex: 1.15,
              display: "flex",
              flexDirection: "column",
              gap: 28,
            }}
          >
            {/* Upcoming Session Card */}
            <div
              style={{
                backgroundColor: COLORS.white,
                borderRadius: 28,
                border: `1.5px solid ${COLORS.n300}`,
                overflow: "hidden",
                boxShadow: "0 20px 54px rgba(11, 16, 32, 0.06)",
                opacity: interpolate(frame, [0.38 * fps, 0.9 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                translate: interpolate(frame, [0.38 * fps, 0.9 * fps], ["44px 0px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              <div
                style={{
                  backgroundColor: COLORS.novaBlue,
                  padding: "22px 32px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 700,
                      fontSize: 13,
                      letterSpacing: "0.14em",
                      color: COLORS.novaCyan,
                    }}
                  >
                    UPCOMING SESSION
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 800,
                      fontSize: 28,
                      color: COLORS.white,
                    }}
                  >
                    Advanced Calculus
                  </div>
                </div>
                <div
                  style={{
                    fontFamily: FONT_SECONDARY,
                    fontWeight: 600,
                    fontSize: 18,
                    color: "rgba(255, 255, 255, 0.92)",
                  }}
                >
                  Today · 4:00 PM · 60 Min
                </div>
              </div>

              <div
                style={{
                  padding: "24px 32px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 700,
                      fontSize: 20,
                      color: COLORS.n900,
                    }}
                  >
                    Yohannes Tesema
                  </div>
                  <div
                    style={{
                      marginTop: 4,
                      fontFamily: FONT_SECONDARY,
                      fontWeight: 500,
                      fontSize: 16,
                      color: "#52607A",
                    }}
                  >
                    Joining via video · Verified Mentor
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12 }}>
                  <div
                    style={{
                      padding: "12px 24px",
                      borderRadius: 999,
                      backgroundColor: COLORS.novaBlue,
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 700,
                      fontSize: 16,
                      color: COLORS.white,
                    }}
                  >
                    Join Now
                  </div>
                  <div
                    style={{
                      padding: "12px 24px",
                      borderRadius: 999,
                      border: `1.5px solid ${COLORS.n300}`,
                      fontFamily: FONT_PRIMARY,
                      fontWeight: 600,
                      fontSize: 16,
                      color: COLORS.n700,
                    }}
                  >
                    Reschedule
                  </div>
                </div>
              </div>
            </div>

            {/* Academic Progress Card */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.white,
                borderRadius: 28,
                border: `1.5px solid ${COLORS.n300}`,
                padding: "32px 36px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 20px 54px rgba(11, 16, 32, 0.06)",
                opacity: interpolate(frame, [0.5 * fps, 1.02 * fps], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
                translate: interpolate(frame, [0.5 * fps, 1.02 * fps], ["0px 44px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: crispEase,
                }),
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    fontFamily: FONT_PRIMARY,
                    fontWeight: 800,
                    fontSize: 28,
                    color: COLORS.n900,
                  }}
                >
                  Academic Progress
                </div>
                <div
                  style={{
                    padding: "8px 16px",
                    borderRadius: 999,
                    backgroundColor: "#DFF7EC",
                    fontFamily: FONT_PRIMARY,
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#0E6B43",
                  }}
                >
                  ↑ 18% improvement this month
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                  marginTop: 20,
                }}
              >
                <ProgressBarRow
                  subject="Calculus"
                  percent={88}
                  color={COLORS.novaBlue}
                  delayFrames={Math.round(0.65 * fps)}
                />
                <ProgressBarRow
                  subject="Physics"
                  percent={72}
                  color={COLORS.sparkOrange}
                  delayFrames={Math.round(0.8 * fps)}
                />
                <ProgressBarRow
                  subject="English"
                  percent={95}
                  color={COLORS.novaMint}
                  delayFrames={Math.round(0.95 * fps)}
                />
              </div>
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
