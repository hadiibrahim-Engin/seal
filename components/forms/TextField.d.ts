import * as React from 'react';
import { IconName } from '../core/Icon';

/**
 * Labelled text input or textarea with gold focus ring and German error text.
 * Use `as="textarea"` for messages. Pass `tone="dark"` on cinematic surfaces.
 */
export interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: React.ReactNode;
  /** Render an input or a textarea. */
  as?: 'input' | 'textarea';
  /** Leading Icon name. */
  icon?: IconName;
  /** Error message (string) — turns the field red and shows the message. */
  error?: string | boolean;
  required?: boolean;
  tone?: 'light' | 'dark';
}

export function TextField(props: TextFieldProps): JSX.Element;
