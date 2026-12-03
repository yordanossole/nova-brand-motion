import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const COLORS = {
  novaBlue: "#2E6AFC",
  sparkOrange: "#DB743A",
  novaCyan: "#52C9FE",
  novaViolet: "#79287A",
  electricIndigo: "#464BEF",
  deepNavy: "#0A2AA8",
  novaMint: "#6CDDAA",
  white: "#FFFFFF",
  n100: "#F7F8FC",
  n200: "#EDF1FA",
  n300: "#DCE3F2",
  n700: "#1C2434",
  n900: "#0B1020",
} as const;

export const GRADIENTS = {
  novaSpectrum: "linear-gradient(135deg, #2E6AFC 0%, #464BEF 50%, #0A2AA8 100%)",
  horizon: "linear-gradient(65deg, #2E6AFC 0%, #52C9FE 100%)",
  ember: "linear-gradient(-65deg, #79287A 0%, #DB743A 100%)",
  aurora: "linear-gradient(-65deg, #6CDDAA 0%, #52C9FE 100%)",
} as const;

export const FONT_PRIMARY = "Plus Jakarta Sans";
export const FONT_SECONDARY = "Manrope";

let fontsLoaded = false;

export const loadBrandFonts = () => {
  if (fontsLoaded) {
    return;
  }
  fontsLoaded = true;

  void Promise.all([
    loadFont({
      family: FONT_PRIMARY,
      url: staticFile("fonts/PlusJakartaSans-Light.ttf"),
      weight: "300",
      style: "normal",
    }),
    loadFont({
      family: FONT_PRIMARY,
      url: staticFile("fonts/PlusJakartaSans-Regular.ttf"),
      weight: "400",
      style: "normal",
    }),
    loadFont({
      family: FONT_PRIMARY,
      url: staticFile("fonts/PlusJakartaSans-SemiBold.ttf"),
      weight: "600",
      style: "normal",
    }),
    loadFont({
      family: FONT_PRIMARY,
      url: staticFile("fonts/PlusJakartaSans-Bold.ttf"),
      weight: "700",
      style: "normal",
    }),
    loadFont({
      family: FONT_PRIMARY,
      url: staticFile("fonts/PlusJakartaSans-ExtraBold.ttf"),
      weight: "800",
      style: "normal",
    }),
    loadFont({
      family: FONT_SECONDARY,
      url: staticFile("fonts/Manrope-Regular.ttf"),
      weight: "400",
      style: "normal",
    }),
    loadFont({
      family: FONT_SECONDARY,
      url: staticFile("fonts/Manrope-Medium.ttf"),
      weight: "500",
      style: "normal",
    }),
    loadFont({
      family: FONT_SECONDARY,
      url: staticFile("fonts/Manrope-SemiBold.ttf"),
      weight: "600",
      style: "normal",
    }),
    loadFont({
      family: FONT_SECONDARY,
      url: staticFile("fonts/Manrope-Bold.ttf"),
      weight: "700",
      style: "normal",
    }),
  ]);
};
