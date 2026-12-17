import React from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export const MathBlock: React.FC<MathBlockProps> = ({
  latex,
  displayMode = true,
  className = '',
}) => {
  let html = latex;
  try {
    html = katex.renderToString(latex, {
      throwOnError: false,
      displayMode,
      strict: false,
    });
  } catch {
    html = latex;
  }

  return (
    <span
      className={`${displayMode ? 'block formula-display' : 'inline-block'} ${className}`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
};
