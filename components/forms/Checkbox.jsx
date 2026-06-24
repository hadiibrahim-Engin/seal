import React from 'react';
import { Icon } from '../core/Icon.jsx';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-check{display:flex;align-items:center;gap:13px;cursor:pointer;font-family:var(--font-body);
    padding:14px 16px;border:1px solid var(--border-hairline);border-radius:var(--radius-sm);
    background:var(--wf-white);transition:border-color var(--dur-base) var(--ease-soft),background var(--dur-base) var(--ease-soft);user-select:none;}
  .wf-check:hover{border-color:var(--border-gold-soft);background:#fffdf8;}
  .wf-check input{position:absolute;opacity:0;width:0;height:0;}
  .wf-check__box{width:22px;height:22px;flex:0 0 auto;border-radius:6px;border:1.5px solid var(--wf-taupe);
    background:var(--wf-white);display:grid;place-items:center;color:var(--wf-ink);
    transition:all var(--dur-fast) var(--ease-soft);}
  .wf-check__box svg{opacity:0;transform:scale(.6);transition:all var(--dur-fast) var(--ease-soft);}
  .wf-check input:checked + .wf-check__box{background:var(--grad-gold);border-color:var(--wf-gold);}
  .wf-check input:checked + .wf-check__box svg{opacity:1;transform:scale(1);}
  .wf-check input:focus-visible + .wf-check__box{box-shadow:0 0 0 3px rgba(198,161,91,.3);}
  .wf-check__txt{font-size:14.5px;color:var(--text-body);}
  .wf-check[data-checked="true"]{border-color:var(--border-gold-soft);background:#fffdf6;}
  .wf-check[data-checked="true"] .wf-check__txt{color:var(--text-strong);font-weight:500;}
  /* radio rounded */
  .wf-check--radio .wf-check__box{border-radius:50%;}
  /* dark */
  .wf-check--dark{background:rgba(255,255,255,.04);border-color:var(--border-on-dark);}
  .wf-check--dark:hover{background:rgba(255,255,255,.07);}
  .wf-check--dark .wf-check__txt{color:#e9dfc9;}
  `;
  const el = document.createElement('style');
  el.id = 'wf-check-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function Checkbox({ label, checked, defaultChecked, onChange, type = 'checkbox', tone = 'light', className = '', ...rest }) {
  inject();
  const isControlled = checked !== undefined;
  const cls = ['wf-check', type === 'radio' && 'wf-check--radio', tone === 'dark' && 'wf-check--dark', className].filter(Boolean).join(' ');
  return (
    <label className={cls} data-checked={checked ? 'true' : undefined}>
      <input
        type={type}
        {...(isControlled ? { checked } : { defaultChecked })}
        onChange={onChange}
        {...rest}
      />
      <span className="wf-check__box"><Icon name="check" size={14} stroke={2.6} /></span>
      <span className="wf-check__txt">{label}</span>
    </label>
  );
}
