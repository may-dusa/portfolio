export const colors = {
  background: "#D5D5D5",
  border: "#CCCBC6",
  textDefault: "#1F1F1F",
  textSubtle: "#6B6B6B",
  accentPink: "#E032A0",
  accentBlue: "#2F4AE2",
} as const;

export const fontFamily = {
  sans: "'DM Sans', system-ui, sans-serif",
  pixelReg: "pixelReg, monospace",
  pixelBold: "pixelBold, monospace",
} as const;

export const fontSize = {
  xs: "0.75rem",
  sm: "0.875rem",
  base: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  "2xl": "1.5rem",
  "3xl": "1.875rem",
  "4xl": "2.25rem",
  "5xl": "3rem",
} as const;

export const spacing = {
  "0": "0px",
  "0.25": "0.25rem",
  "0.5": "0.5rem",
  "0.75": "0.75rem",
  "1": "1rem",
  "1.5": "1.5rem",
  "2": "2rem",
  "2.5": "2.5rem",
  "3": "3rem",
  "4": "4rem",
  "5": "5rem",
  "6": "6rem",
  "8": "8rem",
} as const;

export type Color = keyof typeof colors;
export type FontFamily = keyof typeof fontFamily;
export type FontSize = keyof typeof fontSize;
export type Spacing = keyof typeof spacing;
