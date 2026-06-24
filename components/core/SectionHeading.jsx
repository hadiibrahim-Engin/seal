import React from 'react';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  .wf-sh{display:flex;flex-direction:column;gap:var(--space-4);max-width:var(--container-text);}
  .wf-sh--center{align-items:center;text-align:center;margin-inline:auto;}
  .wf-sh__eyebrow{display:inline-flex;align-items:center;gap:12px;font-family:var(--font-display);
    font-size:var(--fs-overline);letter-spacing:var(--ls-eyebrow);text-transform:uppercase;
    color:var(--text-gold);font-weight:500;}
  .wf-sh__eyebrow::before,.wf-sh__eyebrow::after{content:"";width:34px;height:1px;background:var(--grad-gold-line);}
  .wf-sh--left .wf-sh__eyebrow::before{display:none;}
  .wf-sh__title{font-family:var(--font-heading);font-weight:600;line-height:var(--lh-heading);
    font-size:var(--fs-h2);color:var(--text-strong);margin:0;text-wrap:balance;}
  .wf-sh__lead{font-family:var(--font-heading);font-style:italic;font-size:var(--fs-lead);
    line-height:1.45;color:var(--text-body);margin:0;}
  .wf-sh--dark .wf-sh__title{color:#fff;}
  .wf-sh--dark .wf-sh__lead{color:rgba(244,236,220,.82);}
  `;
  const el = document.createElement('style');
  el.id = 'wf-sh-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function SectionHeading({ eyebrow, title, lead, align = 'left', tone = 'light', className = '', children, ...rest }) {
  inject();
  const cls = ['wf-sh', `wf-sh--${align}`, `wf-sh--${tone}`, className].filter(Boolean).join(' ');
  return (
    <div className={cls} {...rest}>
      {eyebrow ? <span className="wf-sh__eyebrow">{eyebrow}</span> : null}
      {title ? <h2 className="wf-sh__title">{title}</h2> : null}
      {lead ? <p className="wf-sh__lead">{lead}</p> : null}
      {children}
    </div>
  );
}
