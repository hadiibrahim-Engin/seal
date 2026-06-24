import React from 'react';

let injected = false;
function inject() {
  if (injected || typeof document === 'undefined') return;
  injected = true;
  const css = `
  @keyframes wf-hotspot-pulse{0%{box-shadow:0 0 0 0 rgba(230,207,148,.55);}70%{box-shadow:0 0 0 14px rgba(230,207,148,0);}100%{box-shadow:0 0 0 0 rgba(230,207,148,0);}}
  .wf-hotspot{position:absolute;transform:translate(-50%,-50%);display:inline-flex;align-items:center;gap:10px;
    background:none;border:none;cursor:pointer;padding:0;font-family:var(--font-body);z-index:3;}
  .wf-hotspot__dot{width:18px;height:18px;border-radius:50%;background:var(--grad-gold);
    border:2px solid rgba(255,255,255,.85);flex:0 0 auto;position:relative;
    animation:wf-hotspot-pulse 2.6s var(--ease-soft) infinite;transition:transform var(--dur-base) var(--ease-soft);}
  .wf-hotspot__label{font-size:11px;letter-spacing:.12em;text-transform:uppercase;font-weight:600;color:#fff;
    background:var(--surface-glass-dark);-webkit-backdrop-filter:var(--glass-blur);backdrop-filter:var(--glass-blur);
    border:1px solid var(--border-on-dark);border-radius:var(--radius-pill);padding:6px 13px;white-space:nowrap;
    opacity:0;transform:translateX(-6px);transition:opacity var(--dur-base) var(--ease-soft),transform var(--dur-base) var(--ease-soft);}
  .wf-hotspot:hover .wf-hotspot__dot,.wf-hotspot[data-active="true"] .wf-hotspot__dot{transform:scale(1.25);animation-play-state:paused;}
  .wf-hotspot:hover .wf-hotspot__label,.wf-hotspot[data-active="true"] .wf-hotspot__label{opacity:1;transform:translateX(0);}
  .wf-hotspot[data-active="true"] .wf-hotspot__dot{box-shadow:0 0 0 6px rgba(230,207,148,.25),var(--glow-gold-soft);}
  @media (prefers-reduced-motion: reduce){.wf-hotspot__dot{animation:none;}}
  `;
  const el = document.createElement('style');
  el.id = 'wf-hotspot-styles';
  el.textContent = css;
  document.head.appendChild(el);
}

export function Hotspot({ label, active = false, x, y, style, className = '', ...rest }) {
  inject();
  const pos = (x != null || y != null) ? { left: x, top: y } : null;
  return (
    <button
      type="button"
      className={['wf-hotspot', className].filter(Boolean).join(' ')}
      data-active={active ? 'true' : 'false'}
      aria-pressed={active}
      style={{ ...pos, ...style }}
      {...rest}
    >
      <span className="wf-hotspot__dot" />
      {label ? <span className="wf-hotspot__label">{label}</span> : null}
    </button>
  );
}
