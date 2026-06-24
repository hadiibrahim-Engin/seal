import * as React from 'react';

export type CardVariant = 'solid' | 'cream' | 'dark' | 'glass';

/**
 * Surface container. `solid`/`cream` for light sections, `dark` for cinematic
 * sections, `glass` for hotspot/info cards over imagery. Add `frame` for the
 * gold-accent border and `hover` for the cinematic lift.
 */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  /** Gold accent border + soft glow. */
  frame?: boolean;
  /** Lift + glow on hover (use for clickable cards). */
  hover?: boolean;
}

export function Card(props: CardProps): JSX.Element;
