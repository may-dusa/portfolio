import React, { CSSProperties } from "react";
import { BaseLibrary } from "../../libraries";

const { Tokens, Styles } = BaseLibrary;

interface StackItemProps {
  index: string;
  title?: string;
  content: string;
}
interface CaseStudyStack {
  data: Array<StackItemProps>;
  direction: "horizontal" | "vertical";
}

const stackItemsStyles = {
  container: {
    display: "flex",
    flexDirection: "row",
    gap: Tokens.spacing["1"],
  },
  indexContainer: {
    display: "flex",
    flexDirection: "row",
    width: Tokens.spacing["8"],
    height: Tokens.spacing["2"],
    justifyContent: "center",
    alignItems: "center",
    border: `1px solid ${Tokens.colors["border"]}`,
  },
  index: {
    ...Styles.typography["pixelH3"],
  },
  contentContainer: {
    display: "flex",
    flexDirection: "column",
    gap: Tokens.spacing["0"],
  },
  title: {
    ...Styles.typography["bodyBold"],
    ...Styles.textcolors["textDefault"],
  },
  content: {
    ...Styles.typography["body"],
    ...Styles.textcolors["textDefault"],
  },
} satisfies Record<string, CSSProperties>;

const caseStudyStackStyles = {
  horizontal: {
    display: "grid",
    gap: Tokens.spacing["1"],
  },
  vertical: {
    display: "flex",
    flexDirection: "column",
    gap: Tokens.spacing["1"],
  },
} satisfies Record<string, CSSProperties>;

function HorizontalStackItem({ index, title, content }: StackItemProps) {
  return (
    <div style={stackItemsStyles.container}>
      <div style={stackItemsStyles.indexContainer}>
        <p style={stackItemsStyles.index}>{index}</p>
      </div>
      <div style={stackItemsStyles.contentContainer}>
        {title && <h3 style={stackItemsStyles.title}>{title}</h3>}
        <p style={stackItemsStyles.content}>{content}</p>
      </div>
    </div>
  );
}

export default function CaseStudyStack({ data, direction }: CaseStudyStack) {
  return (
    <div
      style={
        direction == "horizontal"
          ? {
              ...caseStudyStackStyles.horizontal,
              gridTemplateColumns: `repeat(${Math.min(data.length, 3)}, 1fr)`,
            }
          : { ...caseStudyStackStyles.vertical }
      }
    >
      {data.map((item, _) => (
        <HorizontalStackItem
          index={item.index}
          title={item.title}
          content={item.content}
        />
      ))}
    </div>
  );
}
