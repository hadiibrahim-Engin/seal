import * as React from 'react';

/**
 * Standard section opener: gold Cinzel eyebrow with hairline rules, a
 * Cormorant title, and an optional italic lead. Use `tone="dark"` on
 * cinematic/espresso sections.
 */
export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Wide-tracked uppercase overline. */
  eyebrow?: React.ReactNode;
  /** Cormorant display title. */
  title?: React.ReactNode;
  /** Italic lead sentence below the title. */
  lead?: React.ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
}

export function SectionHeading(props: SectionHeadingProps): JSX.Element;
