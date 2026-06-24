import React from 'react';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-card{position:relative;border-radius:var(--radius-lg);padding:var(--space-6);
    transition:transform var(--dur-base) var(--ease-cinematic),box-shadow var(--dur-base) var(--ease-cinematic);}
  .wf-card--solid{background:var(--surface-card);box-shadow:var(--shadow-md);border:1px solid var(--border-hairline);}
  .wf-card--cream{background:var(--bg-cream);box-shadow:var(--shadow-sm);border:1px solid var(--border-hairline);}
  .wf-card--dark{background:var(--wf-espresso);color:var(--text-on-dark);box-shadow:var(--shadow-lg);border:1px solid rgba(231,216,160,.14);}
  .wf-card--glass{background:var(--glass-bg-dark);color:#f7f1e2;-webkit-backdrop-filter:var(--glass-blur);
    backdrop-filter:var(--glass-blur);border:var(--glass-border);box-shadow:var(--glass-shadow);}
  .wf-card--frame{border-color:var(--border-gold-soft);box-shadow:var(--shadow-md),var(--glow-gold-soft);}
  .wf-card--hover{cursor:pointer;}
  .wf-card--hover:hover{transform:translateY(-6px);box-shadow:var(--shadow-lg),var(--glow-gold-soft);}
  .wf-card--hover.wf-card--frame:hover{box-shadow:var(--shadow-lg),var(--glow-gold);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-card-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function Card({ children, variant = 'solid', frame = false, hover = false, className = '', style, ...rest }) {
  inject();
  const cls = [
    'wf-card', `wf-card--${variant}`,
    frame && 'wf-card--frame', hover && 'wf-card--hover', className,
  ].filter(Boolean).join(' ');
  return <div className={cls} style={style} {...rest}>{children}</div>;
}
