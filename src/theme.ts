// All design tokens for the app live here. Reskin by editing this file only.
export const colors = {
  bg: "#07140c", // peat-bog black-green
  surface: "#0f2418",
  surfaceRaised: "#163222",
  border: "#2a5a3a",
  shamrock: "#2fbf5b",
  shamrockDim: "#1d7a3a",
  gold: "#e3b23c",
  goldBright: "#ffd56b",
  goldDeep: "#9c7314",
  text: "#e8f2ea",
  textMuted: "#9bb5a2",
  danger: "#d9534f",
  overlay: "rgba(3, 10, 6, 0.92)",
} as const;

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { sm: 6, md: 10, lg: 16, pill: 999 } as const;

export const font = {
  family: undefined as string | undefined,
  title: 26,
  heading: 20,
  body: 15,
  small: 12,
  weightBold: "700" as const,
  weightRegular: "400" as const,
} as const;

export const motif = {
  shamrock: "\u2618", // ☘
  coin: "\u25C9", // ◉ gold coin glyph
  star: "\u2605",
  starEmpty: "\u2606",
} as const;

// Eerie copy. Original text only.
export const copy = {
  appName: "The Hoard & Hops Club",
  tagline: "Every pint is counted. Every coin is watched.",
  brewsTitle: "The Cellar Ledger",
  brewsEmpty: "The cellar is quiet... too quiet. Log your first brew before something else does.",
  rosterTitle: "The Circle of Tasters",
  rosterEmpty: "No one has signed the ledger yet. The little one in the corner is waiting.",
  tastingsTitle: "Whispers from the Tasting Table",
  tastingsEmpty: "No tastings yet. Pour one, if you dare.",
  ageTitle: "Stop, traveller.",
  ageBody:
    "This club keeps records of alcoholic drinks. You must be 18 or older to enter. Something small and greedy is counting its gold beyond this door. It does not like liars.",
  ageConfirm: "I am 18 or older",
  ageDecline: "I am under 18",
  ageDeclined: "Then turn back. The gold is not for you, and neither is the ale.",
  localOnly: "Kept on this device only. Nothing leaves the cellar.",
} as const;
