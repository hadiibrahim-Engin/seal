import * as React from 'react';

/**
 * Card-style checkbox / radio with gold check. Use for Zusatzleistungen
 * (multi-select) and option lists. Works controlled or uncontrolled.
 */
export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  type?: 'checkbox' | 'radio';
  tone?: 'light' | 'dark';
}

export function Checkbox(props: CheckboxProps): JSX.Element;
