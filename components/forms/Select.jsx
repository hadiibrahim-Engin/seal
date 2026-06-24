import React from 'react';
import { Icon } from '../core/Icon.jsx';

// reuses .wf-field styles injected by TextField; inject a minimal fallback + select chevron
let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-select{display:flex;flex-direction:column;gap:8px;width:100%;}
  .wf-select__label{font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:.16em;
    text-transform:uppercase;color:var(--text-muted);}
  .wf-select__label .req{color:var(--wf-gold-deep);margin-left:3px;}
  .wf-select__wrap{position:relative;display:flex;align-items:center;}
  .wf-select__chev{position:absolute;right:14px;color:var(--text-muted);pointer-events:none;}
  .wf-select__ctl{width:100%;height:var(--control-h);padding:0 44px 0 16px;font-family:var(--font-body);
    font-size:15px;color:var(--text-strong);background:var(--wf-white);border:1px solid var(--border-hairline);
    border-radius:var(--radius-sm);outline:none;-webkit-appearance:none;appearance:none;cursor:pointer;
    transition:border-color var(--dur-base) var(--ease-soft),box-shadow var(--dur-base) var(--ease-soft);}
  .wf-select__ctl:hover{border-color:var(--border-gold-soft);}
  .wf-select__ctl:focus{border-color:var(--wf-gold);box-shadow:0 0 0 3px rgba(198,161,91,.18);}
  .wf-select--dark .wf-select__label{color:rgba(231,216,160,.66);}
  .wf-select--dark .wf-select__ctl{background:rgba(255,255,255,.05);border-color:var(--border-on-dark);color:#f7f1e2;}
  .wf-select--dark .wf-select__ctl option{color:#241f16;}
  `;
  const el = document.createElement('style');
  el.id = 'wf-select-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function Select({ label, id, options = [], placeholder, required = false, tone = 'light', className = '', children, ...rest }) {
  inject();
  const fid = id || (label ? `wf-sel-${String(label).toLowerCase().replace(/[^a-z0-9]+/g, '-')}` : undefined);
  const cls = ['wf-select', tone === 'dark' && 'wf-select--dark', className].filter(Boolean).join(' ');
  return (
    <div className={cls}>
      {label ? <label className="wf-select__label" htmlFor={fid}>{label}{required ? <span className="req">*</span> : null}</label> : null}
      <div className="wf-select__wrap">
        <select id={fid} className="wf-select__ctl" required={required} defaultValue={placeholder ? '' : undefined} {...rest}>
          {placeholder ? <option value="" disabled>{placeholder}</option> : null}
          {options.map((o) => {
            const opt = typeof o === 'string' ? { value: o, label: o } : o;
            return <option key={opt.value} value={opt.value}>{opt.label}</option>;
          })}
          {children}
        </select>
        <span className="wf-select__chev"><Icon name="chevronRight" size={16} style={{ transform: 'rotate(90deg)' }} /></span>
      </div>
    </div>
  );
}
