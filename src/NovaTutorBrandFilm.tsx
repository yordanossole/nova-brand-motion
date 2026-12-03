import React from "react";
import { Audio } from "@remotion/media";
import { Track, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { TransitionSeries, linearTiming, springTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { fade } from "@remotion/transitions/fade";
import { loadBrandFonts } from "./brand";
import { OpeningScene } from "./scenes/OpeningScene";
import { MentorStudentScene } from "./scenes/MentorStudentScene";
import { ParentProgressScene } from "./scenes/ParentProgressScene";
import { UiShowcaseScene } from "./scenes/UiShowcaseScene";
import { ClosingScene } from "./scenes/ClosingScene";

loadBrandFonts();

const Soundtrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <Audio
      name="NovaTutor Soundtrack"
      src={staticFile("audio/nova-sound-2.mp3")}
      loop
      volume={interpolate(
        frame,
        [0, 0.5 * fps, durationInFrames - 1.5 * fps, durationInFrames],
        [0, 0.85, 0.85, 0],
        {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        },
      )}
    />
  );
};

export const NovaTutorBrandFilm: React.FC = () => {
  return (
    <>
      <TransitionSeries>
      <TransitionSeries.Sequence name="Opening Monogram" durationInFrames={210}>
        <OpeningScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 24 })}
      />

      <TransitionSeries.Sequence name="Mentor & Student" durationInFrames={210}>
        <MentorStudentScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={slide({ direction: "from-right" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 24 })}
      />

      <TransitionSeries.Sequence name="Parent & Progress" durationInFrames={210}>
        <ParentProgressScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={wipe({ direction: "from-bottom" })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: 24 })}
      />

      <TransitionSeries.Sequence name="UI & Progress Cards" durationInFrames={240}>
        <UiShowcaseScene />
      </TransitionSeries.Sequence>

      <TransitionSeries.Transition
        presentation={fade()}
        timing={linearTiming({ durationInFrames: 24 })}
      />

      <TransitionSeries.Sequence name="Closing End Card" durationInFrames={180}>
        <ClosingScene />
      </TransitionSeries.Sequence>
      </TransitionSeries>
      <Track name="Audio">
        <Soundtrack />
      </Track>
    </>
  );
};
