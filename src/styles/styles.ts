import { CSSProperties } from "react";
import * as Tokens from "./tokens";

interface TypographyToken {
  fontSize: string;
  lineHeight: number;
  letterSpacing?: string;
  fontFamily: string;
  fontWeight?: string;
  backgroundImage?: string;
  WebkitBackgroundClip?: string;
  backgroundClip?: string;
  color?: string;
  display?: string;
}

interface ColorToken {
  color: string;
}

const gradientStyle = {
  backgroundImage: `linear-gradient(to right, ${Tokens.colors.accentBlue}, ${Tokens.colors.accentPink})`,
  WebkitBackgroundClip: "text" as const,
  backgroundClip: "text" as const,
  color: "transparent" as const,
  display: "inline-block" as const,
};

export const gradient: CSSProperties = gradientStyle;

export const typography = {
  pixelH1: {
    fontSize: Tokens.fontSize["5xl"],
    lineHeight: 1.2,
    letterSpacing: "-0.025em",
    fontFamily: Tokens.fontFamily.pixelBold,
    ...gradientStyle,
  },
  pixelH2: {
    fontSize: Tokens.fontSize["3xl"],
    lineHeight: 1.2,
    letterSpacing: "-0.025em",
    fontFamily: Tokens.fontFamily.pixelReg,
  },
  pixelH3: {
    fontSize: Tokens.fontSize["2xl"],
    lineHeight: 1.2,
    letterSpacing: "-0.025em",
    fontFamily: Tokens.fontFamily.pixelReg,
    ...gradientStyle,
  },
  body: {
    fontSize: Tokens.fontSize["base"],
    lineHeight: 1.5,
    letterSpacing: "-0.01em",
    fontFamily: Tokens.fontFamily.sans,
  },
  bodyBold: {
    fontSize: Tokens.fontSize["base"],
    lineHeight: 1.5,
    letterSpacing: "-0.01em",
    fontFamily: Tokens.fontFamily.sans,
    fontWeight: "500",
  },
  bodySmall: {
    fontSize: Tokens.fontSize["sm"],
    lineHeight: 1.5,
    letterSpacing: "-0.01em",
    fontFamily: Tokens.fontFamily.sans,
  },
  caption: {
    fontSize: Tokens.fontSize["xs"],
    lineHeight: 1.5,
    letterSpacing: "-0.01em",
    fontFamily: Tokens.fontFamily.sans,
  },
} satisfies Record<string, TypographyToken>;

export const textcolors = {
  textDefault: {
    color: Tokens.colors.textDefault,
  },
  textSubtle: {
    color: Tokens.colors.textSubtle,
  },
  textBlue: {
    color: Tokens.colors.accentBlue,
  },
  textPink: {
    color: Tokens.colors.accentPink,
  },
} satisfies Record<string, ColorToken>;

export const caseStudyRightPad = {
  paddingRight: "25%",
};

export const caseStudyPadDef = {
  padding: Tokens.spacing["2"],
};
