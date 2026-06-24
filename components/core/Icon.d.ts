import * as React from 'react';

export type IconName =
  | 'arrowRight' | 'arrowDown' | 'chevronRight' | 'chevronLeft'
  | 'phone' | 'mail' | 'mapPin' | 'calendar' | 'clock' | 'users'
  | 'sparkle' | 'star' | 'check' | 'x' | 'menu' | 'rotate3d' | 'play'
  | 'ring' | 'gift' | 'building' | 'whatsapp';

export interface IconProps extends Omit<React.SVGProps<SVGSVGElement>, 'name'> {
  /** Which glyph to render. */
  name: IconName;
  /** Pixel size (width = height). Default 22. */
  size?: number;
  /** Stroke width for line icons (ignored for filled brand glyphs). Default 1.6. */
  stroke?: number;
  /** Icon color. Default 'currentColor'. */
  color?: string;
}

/** Curated thin-line icon set (+ WhatsApp brand glyph) in the Lucide visual style. */
export function Icon(props: IconProps): JSX.Element;
