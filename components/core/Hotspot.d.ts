import * as React from 'react';

/**
 * Pulsing gold marker for the interactive 3D-inspired view. Absolutely
 * positioned via `x`/`y` (any CSS length, e.g. "38%"); reveals its label on
 * hover or when `active`. Parent must be `position:relative`.
 */
export interface HotspotProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Label revealed on hover / when active. */
  label?: React.ReactNode;
  /** Highlighted (selected) state. */
  active?: boolean;
  /** Left position (CSS length). */
  x?: string | number;
  /** Top position (CSS length). */
  y?: string | number;
}

export function Hotspot(props: HotspotProps): JSX.Element;
