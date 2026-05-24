import React from 'react';
import * as Tokens from '../../styles/tokens';

const styles = {
  horizontal: {
    width: '100%',
    height: '1px',
    backgroundColor: Tokens.colors.border,
  },
  vertical: {
    width: '1px',
    height: '100%',
    backgroundColor: Tokens.colors.border,
  },
} satisfies Record<string, React.CSSProperties>;

interface DividerProps {
  type?: 'horizontal' | 'vertical';
}

export default function Divider({ type = 'horizontal' }: DividerProps) {
  return <div style={type === 'vertical' ? styles.vertical : styles.horizontal} />;
}
