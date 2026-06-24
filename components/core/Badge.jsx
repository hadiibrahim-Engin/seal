import React from 'react';
import { Icon } from './Icon.jsx';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-badge{display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 14px;
    border-radius:var(--radius-pill);font-family:var(--font-body);font-weight:600;font-size:10.5px;
    letter-spacing:.16em;text-transform:uppercase;white-space:nowrap;border:1px solid transparent;line-height:1;}
  .wf-badge--sm{height:24px;padding:0 10px;font-size:9.5px;letter-spacing:.12em;}
  .wf-badge .wf-badge__dot{width:6px;height:6px;border-radius:50%;background:currentColor;flex:0 0 auto;}
  .wf-badge--gold{background:var(--grad-gold);color:var(--wf-ink);border-color:transparent;}
  .wf-badge--soft{background:rgba(198,161,91,.14);color:var(--wf-gold-deep);border-color:var(--border-gold-soft);}
  .wf-badge--outline{background:transparent;color:var(--wf-gold-light);border-color:var(--border-on-dark);}
  .wf-badge--neutral{background:var(--wf-cream);color:var(--text-body);border-color:var(--border-hairline);}
  /* booking statuses */
  .wf-badge--new{background:rgba(184,134,47,.16);color:#8a6420;border-color:rgba(184,134,47,.4);}
  .wf-badge--review{background:rgba(125,106,57,.16);color:#6c5a30;border-color:rgba(125,106,57,.4);}
  .wf-badge--confirmed{background:rgba(79,122,74,.16);color:#3f6b3a;border-color:rgba(79,122,74,.45);}
  .wf-badge--declined{background:rgba(155,59,52,.14);color:#9b3b34;border-color:rgba(155,59,52,.4);}
  .wf-badge--blocked{background:rgba(36,31,22,.1);color:#4a4234;border-color:rgba(36,31,22,.25);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-badge-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function Badge({ children, variant = 'soft', size = 'md', icon, dot = false, className = '', ...rest }) {
  inject();
  const cls = ['wf-badge', `wf-badge--${variant}`, size === 'sm' && 'wf-badge--sm', className].filter(Boolean).join(' ');
  return (
    <span className={cls} {...rest}>
      {dot ? <span className="wf-badge__dot" /> : null}
      {icon ? <Icon name={icon} size={size === 'sm' ? 12 : 14} /> : null}
      {children}
    </span>
  );
}
