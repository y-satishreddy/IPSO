import { FEATURE_FLAGS } from "../config/featureFlags.js";
import { assetUrl } from "../utils/assetUrl.js";

export const DEFAULT_HERO_BANNER_DATA = {
  headline:
    "The institutional voice of Indian CRDMO. Formed to turn proven capability into global standing.",
  subline:
    "IPSO was founded by India's leading CRDMO companies. It works with Government, regulators and academia on policy reform, regulatory clarity and industry-ready talent.",
  introParagraph:
    "India's CRDMO companies are trusted today with harder problems than they were a decade ago. IPSO was launched at BioAsia 2025 in Hyderabad to give that capability a collective voice, in a sector the BCG–IPSO report estimates could reach USD 25 billion by 2035.",
  buttons: {
    primary: "Explore Membership",
    primaryLink: "/membership",
    secondary: "Our Work on Policy",
    secondaryLink: FEATURE_FLAGS.showFocusAreasPage
      ? "/focus-areas"
      : "/insights#policy",
  },
  stages: [
    {
      id: "discovery",
      num: "01",
      title: "Research & Discovery",
      image: assetUrl("/images/banner/stage-1.jpg"),
      accentColor: "#F26522",
      darkAccentColor: "#F58357",
    },
    {
      id: "development",
      num: "02",
      title: "Development",
      image: assetUrl("/images/banner/stage-2.jpg"),
      accentColor: "#F58357",
      darkAccentColor: "#FBC8B4",
    },
    {
      id: "manufacturing",
      num: "03",
      title: "Manufacturing",
      image: assetUrl("/images/banner/stage-3.jpg"),
      accentColor: "#1E5F2F",
      darkAccentColor: "#72B164",
    },
  ],
};
