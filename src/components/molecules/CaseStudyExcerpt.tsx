import React, { CSSProperties } from "react";
import { BaseLibrary } from "../../libraries";

const { Tokens, Styles } = BaseLibrary;

const styles = {
  caseStudyExcerptContainer: {
    display: "flex",
    flexDirection: "column",
    gap: Tokens.spacing["1.5"],
    width: "100%",
    ...Styles.caseStudyPadDef,
  },
  caseStudyExcerptTitle: {
    ...Styles.typography["pixelH2"],
    ...Styles.textcolors["textDefault"],
  },
} satisfies Record<string, CSSProperties>;

interface CaseStudyExcerptProps {
  title?: string;
  children?: React.ReactNode;
}

export default function CaseStudyExcerpt({
  title,
  children,
}: CaseStudyExcerptProps) {
  return (
    <div style={styles.caseStudyExcerptContainer}>
      {title && <h2 style={styles.caseStudyExcerptTitle}>{title}</h2>}
      {children}
    </div>
  );
}
