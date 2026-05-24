import React from "react";
import { BaseLibrary } from "../../libraries";

const { Tokens, Styles } = BaseLibrary;

interface CaseStudyHeaderProps {
  title: string;
  blurp: string;
  impact?: string;
  tags?: string;
}

const styles = {
  caseStudyHeaderContainer: {
    width: "100%",
    ...Styles.caseStudyPadDef,
    ...Styles.caseStudyRightPad,
    display: "flex",
    flexDirection: "column",
    gap: Tokens.spacing["1.5"],
  },
  title: {
    ...Styles.typography["pixelH1"],
  },
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: Tokens.spacing["0.5"],
  },
  blurp: {
    ...Styles.typography["body"],
    ...Styles.textcolors["textSubtle"],
  },
  impact: {
    ...Styles.typography["bodyBold"],
    ...Styles.textcolors["textSubtle"],
  },
} satisfies Record<string, React.CSSProperties>;

export default function CaseStudyHeader({
  title,
  blurp,
  impact,
  tags,
}: CaseStudyHeaderProps) {
  return (
    <div style={styles.caseStudyHeaderContainer}>
      <h1 style={styles.title}>{title}</h1>
      <div style={styles.contentContainer}>
        <p style={styles.blurp}>{blurp}</p>
        {impact && <p style={styles.impact}>{impact}</p>}
      </div>
    </div>
  );
}
