import * as React from 'react';
import { IconName } from './Icon';

export type ButtonVariant = 'primary' | 'secondary' | 'glass' | 'ghost' | 'dark' | 'whatsapp';
export type ButtonSize = 'sm' | 'md' | 'lg';

/**
 * Primary call-to-action button for The White Flower.
 * Pill-shaped, uppercase Jost label with wide tracking; `primary` is the
 * metallic-gold fill, `glass` sits over hero imagery, `whatsapp` is the
 * functional green. Renders as <a> when `href` is set.
 *
 * @startingPoint section="Core" subtitle="Gold, glass, ghost & WhatsApp CTAs" viewport="700x180"
 */
export interface ButtonProps extends React.HTMLAttributes<HTMLElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Leading icon — an Icon name string or a node. */
  icon?: IconName | React.ReactNode;
  /** Trailing icon — an Icon name string or a node. */
  iconRight?: IconName | React.ReactNode;
  /** Full-width block button. */
  block?: boolean;
  /** Render as a link. */
  href?: string;
  /** Override the element tag. */
  as?: keyof JSX.IntrinsicElements;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export function Button(props: ButtonProps): JSX.Element;
