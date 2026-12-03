import React from "react";
import { Composition, Folder } from "remotion";
import { NovaTutorBrandFilm } from "./NovaTutorBrandFilm";
import { OpeningScene } from "./scenes/OpeningScene";
import { MentorStudentScene } from "./scenes/MentorStudentScene";
import { ParentProgressScene } from "./scenes/ParentProgressScene";
import { UiShowcaseScene } from "./scenes/UiShowcaseScene";
import { ClosingScene } from "./scenes/ClosingScene";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="NovaTutorBrandFilm"
        component={NovaTutorBrandFilm}
        durationInFrames={954}
        fps={60}
        width={1920}
        height={1080}
      />
      <Folder name="Scenes">
        <Composition
          id="OpeningScene"
          component={OpeningScene}
          durationInFrames={210}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="MentorStudentScene"
          component={MentorStudentScene}
          durationInFrames={210}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="ParentProgressScene"
          component={ParentProgressScene}
          durationInFrames={210}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="UiShowcaseScene"
          component={UiShowcaseScene}
          durationInFrames={240}
          fps={60}
          width={1920}
          height={1080}
        />
        <Composition
          id="ClosingScene"
          component={ClosingScene}
          durationInFrames={180}
          fps={60}
          width={1920}
          height={1080}
        />
      </Folder>
    </>
  );
};
