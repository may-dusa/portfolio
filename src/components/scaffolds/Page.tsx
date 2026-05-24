import React from "react";
import * as Tokens from "../../styles/tokens";
import Divider from "../atoms/Divider";

const styles = {
  container: {
    display: "flex",
    width: "100%",
    height: "100vh",
    flexDirection: "row",
    backgroundColor: Tokens.colors.background,
  },
  side: {
    flex: "0 0 20%",
    height: "100%",
  },
  main: {
    flex: "1",
  },
} satisfies Record<string, React.CSSProperties>;

interface PageProps {
  side: React.ReactNode;
  main: React.ReactNode;
}

export default function Page({ side, main }: PageProps) {
  return (
    <div style={styles.container}>
      <div style={styles.side}>{side}</div>
      <Divider type="vertical" />
      <div style={styles.main}>{main}</div>
    </div>
  );
}
