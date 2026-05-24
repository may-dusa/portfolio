import React from "react";
import { BaseLibrary } from "../libraries";
import CaseStudyHeader from "../components/molecules/CaseStudyHeader";
import Divider from "../components/atoms/Divider";
import CaseStudyExcerpt from "../components/molecules/CaseStudyExcerpt";
import CaseStudyStack from "../components/molecules/CaseStudyStack";

const { Tokens, Styles } = BaseLibrary;

const styles = {
  body: {
    ...Styles.typography["body"],
    ...Styles.textcolors["textDefault"],
  },
} satisfies Record<string, React.CSSProperties>;

const headerData = {
  title: "evolving programs to journey builder",
  blurp:
    "When it was called Programs, the feature quietly gathered dust. Not because the idea was flawed — but because users couldn't build anything themselves. They'd arrive with hand-drawn flows, walk engineering through their vision, then wait weeks for manual configuration. Once live, they could barely touch it.",
  impact: "We saw a chance to change that entirely.",
};

const problemHorizontalStackData = [
  {
    index: "# 01",
    title: "The workflow was mainly handled by internal teams",
    content:
      "Customers described what they needed, engineering built it, and users got back a fixed structure.",
  },
  {
    index: "# 02",
    title: "Timelines slipped when internal teams were stretched",
    content:
      "Prioritization became a negotiation. Any change meant going back through the same loop.",
  },
  {
    index: "# 03",
    title:
      "Programs was perceived as an internal tool serving specific contracted use cases",
    content: "It wasn't growing. It wasn't being discovered. It had a ceiling.",
  },
];

export default function JourneyBuilderPage() {
  return (
    <div>
      <CaseStudyHeader
        title={headerData.title}
        blurp={headerData.blurp}
        impact={headerData.impact}
      />
      <Divider type="horizontal" />
      <CaseStudyExcerpt title="the problem">
        <p style={{ ...styles.body, ...Styles.caseStudyRightPad }}>
          Programs was a modest utility within Innovaccer's Experience pillar —
          email, SMS, and phone call sequences enabling healthcare providers to
          reach patients in a structured, proactive way.
        </p>
        <CaseStudyStack
          data={problemHorizontalStackData}
          direction="horizontal"
        />
      </CaseStudyExcerpt>
    </div>
  );
}
