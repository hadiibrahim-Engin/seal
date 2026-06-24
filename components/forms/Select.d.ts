import * as React from 'react';

export interface SelectOption { value: string; label: string; }

/**
 * Styled native select with gold focus ring and chevron. Pass `options`
 * as strings or {value,label}. Use `placeholder` for the disabled prompt.
 */
export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: React.ReactNode;
  options?: Array<string | SelectOption>;
  placeholder?: string;
  required?: boolean;
  tone?: 'light' | 'dark';
}

export function Select(props: SelectProps): JSX.Element;
