import React from 'react';
import { Icon } from '../core/Icon.jsx';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-field{display:flex;flex-direction:column;gap:8px;width:100%;}
  .wf-field__label{font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:.16em;
    text-transform:uppercase;color:var(--text-muted);}
  .wf-field__label .req{color:var(--wf-gold-deep);margin-left:3px;}
  .wf-field__wrap{position:relative;display:flex;align-items:center;}
  .wf-field__wrap .wf-field__icon{position:absolute;left:16px;color:var(--text-muted);pointer-events:none;}
  .wf-field__ctl{width:100%;height:var(--control-h);padding:0 16px;font-family:var(--font-body);
    font-size:15px;color:var(--text-strong);background:var(--wf-white);border:1px solid var(--border-hairline);
    border-radius:var(--radius-sm);transition:border-color var(--dur-base) var(--ease-soft),box-shadow var(--dur-base) var(--ease-soft);
    outline:none;-webkit-appearance:none;appearance:none;}
  .wf-field__ctl::placeholder{color:var(--wf-taupe);}
  .wf-field__wrap--icon .wf-field__ctl{padding-left:46px;}
  textarea.wf-field__ctl{height:auto;min-height:120px;padding-top:14px;line-height:1.55;resize:vertical;}
  .wf-field__ctl:hover{border-color:var(--border-gold-soft);}
  .wf-field__ctl:focus{border-color:var(--wf-gold);box-shadow:0 0 0 3px rgba(198,161,91,.18);}
  .wf-field--error .wf-field__ctl{border-color:var(--wf-danger);}
  .wf-field--error .wf-field__ctl:focus{box-shadow:0 0 0 3px rgba(155,59,52,.16);}
  .wf-field__msg{font-family:var(--font-body);font-size:12.5px;color:var(--wf-danger);display:flex;align-items:center;gap:6px;}
  /* dark surface variant */
  .wf-field--dark .wf-field__label{color:rgba(231,216,160,.66);}
  .wf-field--dark .wf-field__ctl{background:rgba(255,255,255,.05);border-color:var(--border-on-dark);color:#f7f1e2;}
  .wf-field--dark .wf-field__ctl::placeholder{color:rgba(231,216,160,.4);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-field-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function TextField({
  label, id, as = 'input', icon, error, required = false, tone = 'light', className = '', ...rest
}) {
  inject();
  const Ctl = as === 'textarea' ? 'textarea' : 'input';
  const fid = id || (label ? `wf-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : undefined);
  const cls = ['wf-field', tone === 'dark' && 'wf-field--dark', error && 'wf-field--error', className].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      {label ? <label className="wf-field__label" htmlFor={fid}>{label}{required ? <span className="req">*</span> : null}</label> : null}
      <div className={['wf-field__wrap', icon && 'wf-field__wrap--icon'].filter(Boolean).join(' ')}>
        {icon ? <span className="wf-field__icon"><Icon name={icon} size={18} /></span> : null}
        <Ctl id={fid} className="wf-field__ctl" aria-invalid={!!error} required={required} {...rest} />
      </div>
      {error && typeof error === 'string' ? <span className="wf-field__msg"><Icon name="x" size={13} />{error}</span> : null}
    </div>
  );
}
