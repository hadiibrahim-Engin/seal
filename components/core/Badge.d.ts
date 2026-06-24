import * as React from 'react';
import { IconName } from './Icon';

export type BadgeVariant =
  | 'gold' | 'soft' | 'outline' | 'neutral'
  | 'new' | 'review' | 'confirmed' | 'declined' | 'blocked';

/**
 * Small uppercase pill — service tags (Hochzeiten, Verlobungen…) and booking
 * status labels (Neu, In Prüfung, Bestätigt, Abgelehnt, Storniert).
 */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  /** Optional leading Icon name. */
  icon?: IconName;
  /** Show a leading status dot. */
  dot?: boolean;
}

export function Badge(props: BadgeProps): JSX.Element;
